"use client";

import { useEffect, useState } from 'react';
import { Book } from '../types';
import { API_BASE_URL } from '../config';

export default function BooksPage() {
    const [books, setBooks] = useState<Book[]>([]);
    const [newBook, setNewBook] = useState({ title: '', author: '', isbn: '', total_copies: 1 });
    const [loading, setLoading] = useState(true);

    const fetchBooks = async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/books/`);
            const data = await res.json();
            setBooks(data);
        } catch (error) {
            console.error("Failed to fetch books", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch(`${API_BASE_URL}/books/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...newBook, available_copies: newBook.total_copies }),
            });
            if (res.ok) {
                setNewBook({ title: '', author: '', isbn: '', total_copies: 1 });
                fetchBooks();
            }
        } catch (error) {
            console.error("Failed to add book", error);
        }
    };

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Books Management</h1>

            {/* Add Book Form */}
            <form onSubmit={handleSubmit} className="mb-8 p-4 border rounded shadow-sm bg-white">
                <h2 className="text-xl mb-4">Add New Book</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-black">
                    <input
                        type="text"
                        placeholder="Title"
                        className="border p-2 rounded"
                        value={newBook.title}
                        onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Author"
                        className="border p-2 rounded"
                        value={newBook.author}
                        onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
                        required
                    />
                    <input
                        type="text"
                        placeholder="ISBN"
                        className="border p-2 rounded"
                        value={newBook.isbn}
                        onChange={(e) => setNewBook({ ...newBook, isbn: e.target.value })}
                    />
                    <input
                        type="number"
                        placeholder="Total Copies"
                        className="border p-2 rounded"
                        min="1"
                        value={newBook.total_copies}
                        onChange={(e) => setNewBook({ ...newBook, total_copies: parseInt(e.target.value) })}
                        required
                    />
                </div>
                <button type="submit" className="mt-4 bg-blue-500 text-white px-4 py-2 rounded">
                    Add Book
                </button>
            </form>

            {/* Books List */}
            {loading ? (
                <p>Loading...</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white border">
                        <thead>
                            <tr className="bg-gray-100 text-black">
                                <th className="py-2 px-4 border">ID</th>
                                <th className="py-2 px-4 border">Title</th>
                                <th className="py-2 px-4 border">Author</th>
                                <th className="py-2 px-4 border">ISBN</th>
                                <th className="py-2 px-4 border">Available / Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {books.map((book) => (
                                <tr key={book.id} className="text-center text-black">
                                    <td className="py-2 px-4 border">{book.id}</td>
                                    <td className="py-2 px-4 border">{book.title}</td>
                                    <td className="py-2 px-4 border">{book.author}</td>
                                    <td className="py-2 px-4 border">{book.isbn || '-'}</td>
                                    <td className="py-2 px-4 border">
                                        {book.available_copies} / {book.total_copies}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
