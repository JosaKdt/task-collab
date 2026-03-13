import React from "react";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-center p-6 bg-gray-100 dark:bg-gray-900">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">TaskMate</h1>
        <nav className="space-x-4">
          <Link
            to="/login"
            className="text-gray-700 dark:text-gray-300 hover:text-white-500 transition-colors"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="text-white bg-white- hover:bg-white-600 px-4 py-2 rounded-md transition-colors"
          >
            Sign Up
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="flex flex-col items-center text-center px-6 py-16 bg-white dark:bg-gray-800">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
          Collaborez efficacement avec votre équipe
        </h2>
        <p className="text-gray-700 dark:text-gray-300 max-w-xl mb-6">
          Gérez vos tâches et projets, assignez des responsabilités et suivez la progression pour
          rester toujours à jour.
        </p>
        <div className="flex gap-4">
          <Link
            to="/register"
            className="px-6 py-3 bg-white-500 text-white rounded-md font-medium hover:bg-blue-600 transition"
          >
            Commencer maintenant
          </Link>
          <Link
            to="/login"
            className="px-6 py-3 border border-blue-500 text-blue-500 rounded-md font-medium hover:bg-blue-50 dark:hover:bg-gray-700 transition"
          >
            Se connecter
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-8 px-6 py-16 bg-gray-50 dark:bg-gray-900">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow hover:shadow-md transition">
          <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
            Gestion des tâches
          </h3>
          <p className="text-gray-700 dark:text-gray-300">
            Créez, assignez et suivez vos tâches facilement avec votre équipe.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow hover:shadow-md transition">
          <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
            Projets organisés
          </h3>
          <p className="text-gray-700 dark:text-gray-300">
            Centralisez tous vos projets et suivez leur progression en un coup d'œil.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow hover:shadow-md transition">
          <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
            Notifications
          </h3>
          <p className="text-gray-700 dark:text-gray-300">
            Recevez des alertes pour ne jamais manquer une mise à jour importante.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300">
        &copy; {new Date().getFullYear()} Task Collab. Tous droits réservés.
      </footer>
    </div>
  );
};

export default Home;
