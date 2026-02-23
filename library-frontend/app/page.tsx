import Link from 'next/link';

export default function Home() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
      <Link href="/books" className="p-6 bg-blue-500 text-white rounded-lg shadow-lg hover:bg-blue-600 transition">
        <h2 className="text-2xl font-bold mb-2">Manage Books</h2>
        <p>Add, edit, and view all books in the library.</p>
      </Link>
      <Link href="/members" className="p-6 bg-green-500 text-white rounded-lg shadow-lg hover:bg-green-600 transition">
        <h2 className="text-2xl font-bold mb-2">Manage Members</h2>
        <p>Register new members and update details.</p>
      </Link>
      <Link href="/lending" className="p-6 bg-purple-500 text-white rounded-lg shadow-lg hover:bg-purple-600 transition">
        <h2 className="text-2xl font-bold mb-2">Lending Operations</h2>
        <p>Borrow and return books.</p>
      </Link>
    </div>
  );
}
