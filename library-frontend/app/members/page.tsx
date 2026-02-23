"use client";

import { useEffect, useState } from 'react';
import { Member } from '../types';
import { API_BASE_URL } from '../config';

export default function MembersPage() {
    const [members, setMembers] = useState<Member[]>([]);
    const [newMember, setNewMember] = useState({ first_name: '', last_name: '', email: '', phone: '' });
    const [loading, setLoading] = useState(true);

    const fetchMembers = async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/members/`);
            const data = await res.json();
            setMembers(data);
        } catch (error) {
            console.error("Failed to fetch members", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMembers();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch(`${API_BASE_URL}/members/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newMember),
            });
            if (res.ok) {
                setNewMember({ first_name: '', last_name: '', email: '', phone: '' });
                fetchMembers();
            }
        } catch (error) {
            console.error("Failed to add member", error);
        }
    };

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Members Management</h1>

            {/* Add Member Form */}
            <form onSubmit={handleSubmit} className="mb-8 p-4 border rounded shadow-sm bg-white">
                <h2 className="text-xl mb-4">Add New Member</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-black">
                    <input
                        type="text"
                        placeholder="First Name"
                        className="border p-2 rounded"
                        value={newMember.first_name}
                        onChange={(e) => setNewMember({ ...newMember, first_name: e.target.value })}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Last Name"
                        className="border p-2 rounded"
                        value={newMember.last_name}
                        onChange={(e) => setNewMember({ ...newMember, last_name: e.target.value })}
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        className="border p-2 rounded"
                        value={newMember.email}
                        onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Phone"
                        className="border p-2 rounded"
                        value={newMember.phone}
                        onChange={(e) => setNewMember({ ...newMember, phone: e.target.value })}
                    />
                </div>
                <button type="submit" className="mt-4 bg-green-500 text-white px-4 py-2 rounded">
                    Add Member
                </button>
            </form>

            {/* Members List */}
            {loading ? (
                <p>Loading...</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white border">
                        <thead>
                            <tr className="bg-gray-100 text-black">
                                <th className="py-2 px-4 border">ID</th>
                                <th className="py-2 px-4 border">Name</th>
                                <th className="py-2 px-4 border">Email</th>
                                <th className="py-2 px-4 border">Phone</th>
                                <th className="py-2 px-4 border">Join Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {members.map((member) => (
                                <tr key={member.id} className="text-center text-black">
                                    <td className="py-2 px-4 border">{member.id}</td>
                                    <td className="py-2 px-4 border">{member.first_name} {member.last_name}</td>
                                    <td className="py-2 px-4 border">{member.email}</td>
                                    <td className="py-2 px-4 border">{member.phone || '-'}</td>
                                    <td className="py-2 px-4 border">{member.join_date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
