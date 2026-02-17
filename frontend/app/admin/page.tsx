'use client';

import { useState, useEffect } from 'react';
import { booksAPI, borrowingsAPI, categoriesAPI } from '@/lib/api';
import { useAuthStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Book {
  id: number;
  title: string;
  author: string;
  totalCopies: number;
  availableCopies: number;
}

export default function AdminPage() {
  const router = useRouter();
  const { user, token } = useAuthStore();
  const [books, setBooks] = useState<Book[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [newBook, setNewBook] = useState({ title: '', author: '', totalCopies: 1, availableCopies: 1 });
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (!token || !user?.roles.includes('ROLE_ADMIN')) {
      router.push('/');
      return;
    }
    loadData();
  }, [token, user]);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [booksRes, statsRes] = await Promise.all([
        booksAPI.list(),
        borrowingsAPI.statistics(),
      ]);
      setBooks(booksRes.data);
      setStats(statsRes.data);
    } catch (err) {
      console.error('Erreur:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddBook = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await booksAPI.create(newBook);
      setSuccessMessage('✅ Livre ajouté avec succès!');
      setTimeout(() => setSuccessMessage(''), 3000);
      setNewBook({ title: '', author: '', totalCopies: 1, availableCopies: 1 });
      loadData();
    } catch (err) {
      alert('Erreur lors de l\'ajout');
    }
  };

  const handleDeleteBook = async (id: number, title: string) => {
    if (confirm(`Êtes-vous sûr de vouloir supprimer "${title}"?`)) {
      try {
        await booksAPI.delete(id);
        setSuccessMessage('✅ Livre supprimé avec succès!');
        setTimeout(() => setSuccessMessage(''), 3000);
        loadData();
      } catch (err) {
        alert('Erreur lors de la suppression');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">📚</span>
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              BiblioSystem
            </span>
          </Link>
          <div className="flex gap-4">
            <Link href="/books" className="text-indigo-600 hover:text-indigo-800 font-medium transition">
              📖 Livres
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">👨‍💼 Tableau de Bord Admin</h1>
          <p className="text-gray-600">Gérez votre bibliothèque et consultez les statistiques</p>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-lg flex items-start gap-3 animate-fade-in">
            <span className="text-xl">✅</span>
            <span>{successMessage}</span>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-300">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-6 py-3 font-semibold transition ${
              activeTab === 'dashboard'
                ? 'text-indigo-600 border-b-2 border-indigo-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            📊 Tableau de Bord
          </button>
          <button
            onClick={() => setActiveTab('books')}
            className={`px-6 py-3 font-semibold transition ${
              activeTab === 'books'
                ? 'text-indigo-600 border-b-2 border-indigo-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            📚 Livres
          </button>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div>
            {isLoading ? (
              <div className="flex justify-center items-center py-20">
                <div className="text-center">
                  <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4 mx-auto"></div>
                  <p className="text-gray-600 font-medium">Chargement...</p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Card 1 */}
                <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-indigo-500">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Total des Livres</p>
                      <p className="text-3xl font-bold text-indigo-600 mt-2">{books.length}</p>
                    </div>
                    <div className="text-4xl">📚</div>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-blue-500">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Total des Emprunts</p>
                      <p className="text-3xl font-bold text-blue-600 mt-2">{stats?.total_borrowings || 0}</p>
                    </div>
                    <div className="text-4xl">📋</div>
                  </div>
                </div>

                {/* Card 3 */}
                <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-green-500">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Emprunts Actifs</p>
                      <p className="text-3xl font-bold text-green-600 mt-2">{stats?.active_borrowings || 0}</p>
                    </div>
                    <div className="text-4xl">🔵</div>
                  </div>
                </div>

                {/* Card 4 */}
                <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-purple-500">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Emprunts Retournés</p>
                      <p className="text-3xl font-bold text-purple-600 mt-2">{stats?.returned_borrowings || 0}</p>
                    </div>
                    <div className="text-4xl">✅</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Books Tab */}
        {activeTab === 'books' && (
          <div className="space-y-8">
            {/* Add Book Form */}
            <div className="bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">➕ Ajouter un Nouveau Livre</h2>
              <form onSubmit={handleAddBook} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Titre du livre"
                    value={newBook.title}
                    onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Auteur"
                    value={newBook.author}
                    onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="number"
                    placeholder="Nombre total de copies"
                    value={newBook.totalCopies}
                    onChange={(e) => setNewBook({ ...newBook, totalCopies: parseInt(e.target.value) })}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                  <input
                    type="number"
                    placeholder="Copies disponibles"
                    value={newBook.availableCopies}
                    onChange={(e) => setNewBook({ ...newBook, availableCopies: parseInt(e.target.value) })}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-3 rounded-lg hover:shadow-lg transition font-semibold"
                >
                  ➕ Ajouter le Livre
                </button>
              </form>
            </div>

            {/* Books List */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="px-8 py-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900">📚 Catalogue ({books.length})</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Titre</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Auteur</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Total</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Disponibles</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {books.map((book) => (
                      <tr key={book.id} className="hover:bg-gray-50 transition">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{book.title}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{book.author}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{book.totalCopies}</td>
                        <td className="px-6 py-4 text-sm">
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                            book.availableCopies > 0
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}>
                            {book.availableCopies}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <button
                            onClick={() => handleDeleteBook(book.id, book.title)}
                            className="bg-red-100 text-red-600 hover:bg-red-200 px-4 py-2 rounded-lg transition font-medium"
                          >
                            🗑️ Supprimer
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
