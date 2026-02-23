"use client";

import { useEffect, useState } from 'react';
import { Book, Member, BorrowRecord } from '../types';
import { API_BASE_URL } from '../config';

export default function LendingPage() {
    const [borrowRecords, setBorrowRecords] = useState<BorrowRecord[]>([]);
    const [books, setBooks] = useState<Book[]>([]);
    const [members, setMembers] = useState<Member[]>([]);

    const [selectedBook, setSelectedBook] = useState('');
    const [selectedMember, setSelectedMember] = useState('');
    const [message, setMessage] = useState('');

    const fetchData = async () => {
        try {
            const [recordsRes, booksRes, membersRes] = await Promise.all([
                fetch(`${API_BASE_URL}/lending/`),
                fetch(`${API_BASE_URL}/books/`),
                fetch(`${API_BASE_URL}/members/`)
            ]);

            setBorrowRecords(await recordsRes.json());
            setBooks(await booksRes.json());
            setMembers(await membersRes.json());
        } catch (error) {
            console.error("Failed to fetch data", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleBorrow = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('');
        try {
            const res = await fetch(`${API_BASE_URL}/lending/borrow`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ book_id: parseInt(selectedBook), member_id: parseInt(selectedMember) }),
            });

            if (res.ok) {
                setMessage("Book borrowed successfully!");
                fetchData();
            } else {
                const error = await res.json();
                setMessage(`Error: ${error.detail}`);
            }
        } catch (error) {
            setMessage(`Error: failed to borrow book`);
        }
    };

    const handleReturn = async (recordId: number) => {
        setMessage('');
        try {
            const res = await fetch(`${API_BASE_URL}/lending/return/${recordId}`, {
                method: 'POST',
            });
            if (res.ok) {
                setMessage("Book returned successfully!");
                fetchData();
            } else {
                const error = await res.json();
                setMessage(`Error: ${error.detail}`);
            }
        } catch (error) {
            setMessage(`Error: failed to return book`);
        }
    };

    // Helper to find names
    const getBookTitle = (id: number) => books.find(b => b.id === id)?.title || `Book #${id}`;
    const getMemberName = (id: number) => {
        const m = members.find(m => m.id === id);
        return m ? `${m.first_name} ${m.last_name}` : `Member #${id}`;
    };

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Lending Operations</h1>

            {message && <div className="bg-blue-100 p-2 mb-4 rounded text-blue-800">{message}</div>}

            {/* Borrow Form */}
            <form onSubmit={handleBorrow} className="mb-8 p-4 border rounded shadow-sm bg-white">
                <h2 className="text-xl mb-4">Borrow a Book</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-black">
                    <select
                        className="border p-2 rounded"
                        value={selectedMember}
                        onChange={(e) => setSelectedMember(e.target.value)}
                        required
                    >
                        <option value="">Select Member</option>
                        {members.map(m => (
                            <option key={m.id} value={m.id}>{m.first_name} {m.last_name}</option>
                        ))}
                    </select>
                    <select
                        className="border p-2 rounded"
                        value={selectedBook}
                        onChange={(e) => setSelectedBook(e.target.value)}
                        required
                    >
                        <option value="">Select Book</option>
                        {books.filter(b => b.available_copies > 0).map(b => (
                            <option key={b.id} value={b.id}>{b.title} (Copies: {b.available_copies})</option>
                        ))}
                    </select>
                </div>
                <button type="submit" className="mt-4 bg-purple-500 text-white px-4 py-2 rounded">
                    Borrow Book
                </button>
            </form>

            {/* Active Loans List */}
            <h2 className="text-xl mb-4">Active Loans</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white border">
                    <thead>
                        <tr className="bg-gray-100 text-black">
                            <th className="py-2 px-4 border">ID</th>
                            <th className="py-2 px-4 border">Book</th>
                            <th className="py-2 px-4 border">Member</th>
                            <th className="py-2 px-4 border">Borrow Date</th>
                            <th className="py-2 px-4 border">Status</th>
                            <th className="py-2 px-4 border">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {borrowRecords.filter(r => r.status === 'BORROWED').map((record) => (
                            <tr key={record.id} className="text-center text-black">
                                <td className="py-2 px-4 border">{record.id}</td>
                                <td className="py-2 px-4 border">{getBookTitle(record.book_id)}</td>
                                <td className="py-2 px-4 border">{getMemberName(record.member_id)}</td>
                                <td className="py-2 px-4 border">{new Date(record.borrow_date).toLocaleDateString()}</td>
                                <td className="py-2 px-4 border">{record.status}</td>
                                <td className="py-2 px-4 border">
                                    <button
                                        onClick={() => handleReturn(record.id)}
                                        className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                                    >
                                        Return
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
