export interface Book {
    id: number;
    title: string;
    author: string;
    isbn?: string;
    total_copies: number;
    available_copies: number;
}

export interface Member {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone?: string;
    join_date: string;
}

export interface BorrowRecord {
    id: number;
    book_id: number;
    member_id: number;
    borrow_date: string;
    return_date?: string;
    status: string;
    book?: Book;
    member?: Member;
}
