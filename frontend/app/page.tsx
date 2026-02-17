'use client';

import Link from 'next/link';
import { useAuthStore } from '@/lib/store';
import { useEffect, useState } from 'react';
import { authAPI } from '@/lib/api';

export default function Home() {
  const { user, token, setUser, logout } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (token) {
      authAPI.me()
        .then(res => setUser(res.data))
        .catch(() => logout())
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [token]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50">
        <div className="text-center">
          <div className="inline-block">
            <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
          </div>
          <p className="text-gray-600 font-medium">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg' : 'bg-white/80 backdrop-blur-md'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="text-3xl">📚</div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              BiblioSystem
            </h1>
          </div>
          <div className="flex gap-4 items-center">
            {user ? (
              <>
                <div className="hidden sm:flex items-center gap-1 px-3 py-1 bg-indigo-50 rounded-full">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-sm text-gray-700">{user.name}</span>
                </div>
                {user.roles.includes('ROLE_ADMIN') && (
                  <Link href="/admin" className="text-indigo-600 hover:text-indigo-800 font-medium transition">
                    👨‍💼 Admin
                  </Link>
                )}
                <Link href="/books" className="text-indigo-600 hover:text-indigo-800 font-medium transition">
                  📖 Livres
                </Link>
                <Link href="/borrowings" className="text-indigo-600 hover:text-indigo-800 font-medium transition">
                  📋 Emprunts
                </Link>
                <button
                  onClick={() => {
                    logout();
                    window.location.href = '/';
                  }}
                  className="bg-red-50 text-red-600 hover:bg-red-100 px-4 py-2 rounded-lg font-medium transition"
                >
                  Déconnexion
                </button>
              </>
            ) : (
              <>
                <Link href="/auth/login" className="text-indigo-600 hover:text-indigo-800 font-medium transition">
                  Connexion
                </Link>
                <Link href="/auth/register" className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition">
                  S'inscrire
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8 animate-fade-in">
            <span className="inline-block px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold mb-6">
              ✨ Bienvenue sur BiblioSystem
            </span>
          </div>
          <h2 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Votre Bibliothèque
            <br />
            <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              Digitalisée
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Gérez votre collection de livres en ligne, empruntez facilement et suivez vos lectures avec notre plateforme intuitive et moderne.
          </p>
          {!user ? (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/register"
                className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-8 py-4 rounded-lg hover:shadow-xl transition transform hover:scale-105 font-semibold"
              >
                Commencer Gratuitement
              </Link>
              <Link
                href="/auth/login"
                className="bg-white text-indigo-600 px-8 py-4 rounded-lg border-2 border-indigo-600 hover:bg-indigo-50 transition font-semibold"
              >
                Se Connecter
              </Link>
            </div>
          ) : (
            <Link
              href="/books"
              className="inline-block bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-8 py-4 rounded-lg hover:shadow-xl transition transform hover:scale-105 font-semibold"
            >
              Parcourir les Livres
            </Link>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Nos Fonctionnalités</h3>
            <p className="text-gray-600 text-lg">Tout ce dont vous avez besoin pour gérer votre bibliothèque</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group p-8 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl hover:shadow-xl transition transform hover:-translate-y-2">
              <div className="text-5xl mb-4 transform group-hover:scale-110 transition">🔍</div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Recherche Avancée</h4>
              <p className="text-gray-600">Trouvez instantanément les livres que vous cherchez avec notre moteur de recherche puissant et intuitif.</p>
            </div>

            {/* Feature 2 */}
            <div className="group p-8 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl hover:shadow-xl transition transform hover:-translate-y-2">
              <div className="text-5xl mb-4 transform group-hover:scale-110 transition">📖</div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Gestion des Emprunts</h4>
              <p className="text-gray-600">Empruntez et retournez vos livres en quelques clics. Suivi automatique des dates limites.</p>
            </div>

            {/* Feature 3 */}
            <div className="group p-8 bg-gradient-to-br from-cyan-50 to-teal-50 rounded-2xl hover:shadow-xl transition transform hover:-translate-y-2">
              <div className="text-5xl mb-4 transform group-hover:scale-110 transition">📊</div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Statistiques</h4>
              <p className="text-gray-600">Consultez vos statistiques personnelles et suivez votre historique de lectures.</p>
            </div>

            {/* Feature 4 */}
            <div className="group p-8 bg-gradient-to-br from-teal-50 to-green-50 rounded-2xl hover:shadow-xl transition transform hover:-translate-y-2">
              <div className="text-5xl mb-4 transform group-hover:scale-110 transition">🏆</div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Catégories Organisées</h4>
              <p className="text-gray-600">Parcourez les livres par catégories pour découvrir de nouveaux titres facilement.</p>
            </div>

            {/* Feature 5 */}
            <div className="group p-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl hover:shadow-xl transition transform hover:-translate-y-2">
              <div className="text-5xl mb-4 transform group-hover:scale-110 transition">👥</div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Gestion Admin</h4>
              <p className="text-gray-600">Tableau de bord complet pour les administrateurs avec statistiques en temps réel.</p>
            </div>

            {/* Feature 6 */}
            <div className="group p-8 bg-gradient-to-br from-emerald-50 to-indigo-50 rounded-2xl hover:shadow-xl transition transform hover:-translate-y-2">
              <div className="text-5xl mb-4 transform group-hover:scale-110 transition">🔐</div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Sécurité JWT</h4>
              <p className="text-gray-600">Authentification sécurisée avec tokens JWT pour protéger vos données.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-2xl shadow-md">
              <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent mb-2">
                100%
              </div>
              <p className="text-gray-600 font-medium">Gratuit et Open Source</p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-md">
              <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent mb-2">
                ⚡
              </div>
              <p className="text-gray-600 font-medium">Ultra Rapide et Réactif</p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-md">
              <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent mb-2">
                🌐
              </div>
              <p className="text-gray-600 font-medium">Accessible Partout</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-indigo-600 to-blue-600">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h3 className="text-4xl font-bold mb-6">Prêt à Commencer ?</h3>
            <p className="text-xl mb-8 opacity-90">Rejoignez notre communauté et gérez votre bibliothèque dès maintenant.</p>
            <Link
              href="/auth/register"
              className="inline-block bg-white text-indigo-600 px-8 py-4 rounded-lg hover:shadow-xl transition transform hover:scale-105 font-bold"
            >
              S'Inscrire Maintenant
            </Link>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white font-bold mb-4">BiblioSystem</h4>
              <p className="text-sm">Votre plateforme de gestion de bibliothèque moderne et intuitive.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Produit</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Fonctionnalités</a></li>
                <li><a href="#" className="hover:text-white transition">Tarification</a></li>
                <li><a href="#" className="hover:text-white transition">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Entreprise</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">À Propos</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Légal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Confidentialité</a></li>
                <li><a href="#" className="hover:text-white transition">Conditions</a></li>
                <li><a href="#" className="hover:text-white transition">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2024 BiblioSystem. Tous droits réservés.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
