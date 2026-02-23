import Link from 'next/link';
import { Home, Book, Users, Repeat } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="bg-gray-800 text-white p-4">
            <div className="container mx-auto flex justify-between items-center">
                <Link href="/" className="text-xl font-bold flex items-center gap-2">
                    <Home size={20} /> Library
                </Link>
                <div className="flex gap-4">
                    <Link href="/books" className="flex items-center gap-1 hover:text-gray-300">
                        <Book size={18} /> Books
                    </Link>
                    <Link href="/members" className="flex items-center gap-1 hover:text-gray-300">
                        <Users size={18} /> Members
                    </Link>
                    <Link href="/lending" className="flex items-center gap-1 hover:text-gray-300">
                        <Repeat size={18} /> Lending
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
