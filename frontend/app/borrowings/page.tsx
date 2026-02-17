'use client';

import { useState, useEffect } from 'react';
import { borrowingsAPI } from '@/lib/api';
import { useAuthStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Borrowing {
  id: number;
  bookId: number;
  bookTitle: string;
  borrowDate: string;
  dueDate: string;
  returnDate?: string;
  status: string;
}

export default function BorrowingsPage() {
  const router = useRouter();
  const { user, token } = useAuthStore();
  const [borrowings, setBorrowings] = useState<Borrowing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (!token) {
      router.push('/auth/login');
      return;
    }
    loadBorrowings();
  }, [token]);

  const loadBorrowings = async () => {
    try {
      setIsLoading(true);
      const response = await borrowingsAPI.list();
      setBorrowings(response.data);
    } catch (err) {
      console.error('Erreur:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReturn = async (id: number, bookTitle: string) => {
    try {
      await borrowingsAPI.return(id);
      setSuccessMessage(`✅ "${bookTitle}" retourné avec succès!`);
      setTimeout(() => setSuccessMessage(''), 3000);
      loadBorrowings();
    } catch (err: any) {
      alert('Erreur lors du retour');
    }
  };

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date();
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
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Mes Emprunts</h1>
          <p className="text-gray-600">Gérez vos livres empruntés et vos dates limites</p>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-lg flex items-start gap-3 animate-fade-in">
            <span className="text-xl">✅</span>
            <span>{successMessage}</span>
          </div>
        )}

        {/* Content */}
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4 mx-auto"></div>
              <p className="text-gray-600 font-medium">Chargement de vos emprunts...</p>
            </div>
          </div>
        ) : borrowings.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📭</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Aucun emprunt actif</h3>
            <p className="text-gray-600 mb-6">Vous n'avez aucun livre emprunté pour le moment.</p>
            <Link
              href="/books"
              className="inline-block bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition font-semibold"
            >
              Parcourir les livres
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {borrowings.map((borrowing) => {
              const overdue = isOverdue(borrowing.dueDate);
              const daysLeft = Math.ceil(
                (new Date(borrowing.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
              );

              return (
                <div
                  key={borrowing.id}
                  className={`bg-white rounded-xl shadow-md hover:shadow-lg transition p-6 border-l-4 ${
                    overdue ? 'border-red-500' : 'border-indigo-500'
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    {/* Book Info */}
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        📖 {borrowing.bookTitle}
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500 font-medium">Emprunté le</p>
                          <p className="text-gray-900 font-semibold">{borrowing.borrowDate}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 font-medium">À retourner avant</p>
                          <p className={`font-semibold ${overdue ? 'text-red-600' : 'text-gray-900'}`}>
                            {borrowing.dueDate}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500 font-medium">Statut</p>
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                            borrowing.status === 'active'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-green-100 text-green-700'
                          }`}>
                            {borrowing.status === 'active' ? '🔵 Actif' : '✅ Retourné'}
                          </span>
                        </div>
                        {overdue && (
                          <div>
                            <p className="text-gray-500 font-medium">Retard</p>
                            <p className="text-red-600 font-bold">⚠️ {Math.abs(daysLeft)} j.</p>
                          </div>
                        )}
                        {!overdue && borrowing.status === 'active' && (
                          <div>
                            <p className="text-gray-500 font-medium">Jours restants</p>
                            <p className={`font-bold ${daysLeft <= 3 ? 'text-orange-600' : 'text-green-600'}`}>
                              {daysLeft} j.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action */}
                    {borrowing.status === 'active' && (
                      <button
                        onClick={() => handleReturn(borrowing.id, borrowing.bookTitle)}
                        className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-lg hover:shadow-lg transition font-semibold whitespace-nowrap"
                      >
                        ✅ Retourner
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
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
