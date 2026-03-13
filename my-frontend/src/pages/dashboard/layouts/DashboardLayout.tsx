import { type ReactNode, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiClipboard, FiUsers, FiSettings, FiMenu } from 'react-icons/fi';

interface Props {
  children: ReactNode;
}

export default function DashboardLayout({ children }: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const links = [
    { label: 'Dashboard', path: '/dashboard', icon: <FiHome /> },
    { label: 'Projets', path: '/projects', icon: <FiClipboard /> },
    { label: 'Tâches', path: '/tasks', icon: <FiClipboard /> },
    { label: 'Utilisateurs', path: '/users', icon: <FiUsers /> },
    { label: 'Paramètres', path: '/settings', icon: <FiSettings /> },
  ];

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-30 w-64 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <div className="p-6 flex items-center justify-between md:justify-center">
          <h1 className="text-xl font-bold text-blue-600 dark:text-blue-400">TaskCollab</h1>
          <button className="md:hidden" onClick={() => setSidebarOpen(false)}>✕</button>
        </div>
        <nav className="mt-6">
          {links.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center gap-3 px-6 py-3 hover:bg-gray-200 dark:hover:bg-gray-700 transition rounded ${location.pathname === link.path ? 'bg-gray-200 dark:bg-gray-700 font-semibold' : ''}`}
            >
              {link.icon} {link.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col ml-0 md:ml-64 transition-all duration-300">
        {/* Header */}
        <header className="flex items-center justify-between bg-white dark:bg-gray-800 shadow px-6 py-4">
          <button className="md:hidden" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <FiMenu size={24} />
          </button>
          <div className="flex items-center gap-4">
            <span className="text-gray-700 dark:text-gray-200 font-medium">Bonjour, Admin</span>
            <img
              src="https://i.pravatar.cc/40"
              alt="avatar"
              className="w-10 h-10 rounded-full"
            />
          </div>
        </header>

        {/* Page content */}
        <main className="p-6 overflow-auto flex-1">{children}</main>
      </div>
    </div>
  );
}
