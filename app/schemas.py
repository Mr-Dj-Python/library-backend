from typing import Optional, List
from pydantic import BaseModel
from datetime import date, datetime

# Book Schemas
class BookBase(BaseModel):
    title: str
    author: str
    isbn: Optional[str] = None
    total_copies: int = 1
    available_copies: int = 1

class BookCreate(BookBase):
    pass

class BookUpdate(BaseModel):
    title: Optional[str] = None
    author: Optional[str] = None
    isbn: Optional[str] = None
    total_copies: Optional[int] = None
    available_copies: Optional[int] = None

class BookRead(BookBase):
    id: int

    class Config:
        from_attributes = True

# Member Schemas
class MemberBase(BaseModel):
    first_name: str
    last_name: str
    email: str
    phone: Optional[str] = None
    join_date: Optional[date] = None

class MemberCreate(MemberBase):
    pass

class MemberUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None

class MemberRead(MemberBase):
    id: int
    join_date: date

    class Config:
        from_attributes = True

# BorrowRequest Schema (for borrowing action)
class BorrowRequest(BaseModel):
    book_id: int
    member_id: int

# BorrowRecord Schema (for response)
class BorrowRecordBase(BaseModel):
    book_id: int
    member_id: int
    borrow_date: datetime
    return_date: Optional[datetime] = None
    status: str

class BorrowRecordRead(BorrowRecordBase):
    id: int
    book: Optional[BookRead] = None
    member: Optional[MemberRead] = None

    class Config:
        from_attributes = True
