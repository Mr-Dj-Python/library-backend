from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime
from app.database import get_db
from app.models import BorrowRecord, Book, Member
from app.schemas import BorrowRecordRead, BorrowRequest

router = APIRouter(prefix="/lending", tags=["lending"])

@router.post("/borrow", response_model=BorrowRecordRead)
def borrow_book(borrow_request: BorrowRequest, db: Session = Depends(get_db)):
    # 1. Check if book exists and is available WITH ROW LOCKING
    # This prevents race conditions when multiple requests arrive simultaneously
    book = db.query(Book).filter(Book.id == borrow_request.book_id).with_for_update().first()
    if not book:
        raise HTTPException(status_code=404, detail="Book not found")
    if book.available_copies < 1:
        raise HTTPException(status_code=400, detail="Book is not available")
    
    # 2. Check if member exists
    member = db.query(Member).filter(Member.id == borrow_request.member_id).first()
    if not member:
        raise HTTPException(status_code=404, detail="Member not found")

    # 3. Create Borrow Record
    borrow_record = BorrowRecord(
        book_id=borrow_request.book_id,
        member_id=borrow_request.member_id,
        borrow_date=datetime.utcnow(),
        status="BORROWED"
    )
    
    # 4. Update Book availability
    book.available_copies -= 1
    
    db.add(borrow_record)
    db.add(book)
    db.commit()
    db.refresh(borrow_record)
    return borrow_record

@router.post("/return/{record_id}", response_model=BorrowRecordRead)
def return_book(record_id: int, db: Session = Depends(get_db)):
    borrow_record = db.query(BorrowRecord).filter(BorrowRecord.id == record_id).first()
    if not borrow_record:
        raise HTTPException(status_code=404, detail="Borrow record not found")
    
    if borrow_record.status == "RETURNED":
        raise HTTPException(status_code=400, detail="Book already returned")
    
    # Update Record
    borrow_record.return_date = datetime.utcnow()
    borrow_record.status = "RETURNED"
    
    # Update Book availability
    book = db.query(Book).filter(Book.id == borrow_record.book_id).first()
    if book:
        book.available_copies += 1
        db.add(book)
    
    db.add(borrow_record)
    db.commit()
    db.refresh(borrow_record)
    return borrow_record

@router.get("/", response_model=List[BorrowRecordRead])
def list_loans(member_id: Optional[int] = None, status: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(BorrowRecord)
    if member_id:
        query = query.filter(BorrowRecord.member_id == member_id)
    if status:
        query = query.filter(BorrowRecord.status == status)
    
    records = query.all()
    return records
