'use client';

import { useState, useEffect } from 'react';
import { booksAPI, borrowingsAPI } from '@/lib/api';
import { useAuthStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Book {
  id: number;
  title: string;
  author: string;
  isbn?: string;
  description?: string;
  totalCopies: number;
  availableCopies: number;
  publishedYear?: number;
  publisher?: string;
  category?: { id: number; name: string };
}

export default function BooksPage() {
  const router = useRouter();
  const { user, token } = useAuthStore();
  const [books, setBooks] = useState<Book[]>([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (!token) {
      router.push('/auth/login');
      return;
    }
    loadBooks();
  }, [token, search]);

  const loadBooks = async () => {
    try {
      setIsLoading(true);
      const response = await booksAPI.list(search);
      setBooks(response.data);
    } catch (err: any) {
      setError('Erreur lors du chargement des livres');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBorrow = async (bookId: number, bookTitle: string) => {
    try {
      await borrowingsAPI.create(bookId);
      setSuccessMessage(`✅ "${bookTitle}" emprunté avec succès!`);
      setTimeout(() => setSuccessMessage(''), 3000);
      loadBooks();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erreur lors de l\'emprunt');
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
          <div className="flex gap-4 items-center">
            <span className="text-gray-700 font-medium hidden sm:inline">{user?.name}</span>
            {user?.roles.includes('ROLE_ADMIN') && (
              <Link href="/admin" className="text-indigo-600 hover:text-indigo-800 font-medium transition">
                👨‍💼 Admin
              </Link>
            )}
            <Link href="/borrowings" className="text-indigo-600 hover:text-indigo-800 font-medium transition">
              📋 Mes emprunts
            </Link>
          </div>
        </div>
      </nav>

      {/* Search Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Catalogue de Livres</h1>
          <p className="text-gray-600">Découvrez et empruntez les livres de notre bibliothèque</p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8">
          <input
            type="text"
            placeholder="🔍 Rechercher un livre, un auteur..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-6 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition text-lg"
          />
        </div>

        {/* Messages */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg flex items-start gap-3">
            <span className="text-xl">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {successMessage && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-lg flex items-start gap-3 animate-fade-in">
            <span className="text-xl">✅</span>
            <span>{successMessage}</span>
          </div>
        )}

        {/* Books Grid */}
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4 mx-auto"></div>
              <p className="text-gray-600 font-medium">Chargement des livres...</p>
            </div>
          </div>
        ) : books.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📭</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Aucun livre trouvé</h3>
            <p className="text-gray-600">Essayez une autre recherche</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.map((book) => (
              <div
                key={book.id}
                className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition transform hover:-translate-y-1 overflow-hidden"
              >
                {/* Card Header */}
                <div className="h-32 bg-gradient-to-br from-indigo-100 to-blue-100 flex items-center justify-center">
                  <div className="text-6xl">📖</div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-gray-900 line-clamp-2 mb-1">
                      {book.title}
                    </h3>
                    <p className="text-sm text-indigo-600 font-medium">{book.author}</p>
                  </div>

                  {book.description && (
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      {book.description}
                    </p>
                  )}

                  {/* Book Info */}
                  <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
                    {book.publisher && (
                      <p className="text-xs text-gray-500">
                        <span className="font-semibold">Éditeur:</span> {book.publisher}
                      </p>
                    )}
                    {book.publishedYear && (
                      <p className="text-xs text-gray-500">
                        <span className="font-semibold">Année:</span> {book.publishedYear}
                      </p>
                    )}
                    {book.category && (
                      <p className="text-xs text-gray-500">
                        <span className="font-semibold">Catégorie:</span> {book.category.name}
                      </p>
                    )}
                  </div>

                  {/* Availability */}
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-semibold text-gray-700">Disponibilité</span>
                      <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                        book.availableCopies > 0
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {book.availableCopies}/{book.totalCopies}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-indigo-500 to-blue-500 h-2 rounded-full transition-all"
                        style={{
                          width: `${(book.availableCopies / book.totalCopies) * 100}%`,
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* Button */}
                  <button
                    onClick={() => handleBorrow(book.id, book.title)}
                    disabled={book.availableCopies === 0}
                    className={`w-full py-3 rounded-lg font-semibold transition transform hover:scale-105 ${
                      book.availableCopies > 0
                        ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white hover:shadow-lg'
                        : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {book.availableCopies > 0 ? '📚 Emprunter' : '❌ Indisponible'}
                  </button>
                </div>
              </div>
            ))}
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
