
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, BookOpen, Book as BibleIcon, FileText, Map as MapIcon, LogOut, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { logout, user, isAdmin } = useAuth();

  return (
    <div className="flex flex-col min-h-screen pb-20 bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-indigo-800 text-white p-4 shadow-lg flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-400 rounded-full flex items-center justify-center">
            <span className="font-bold text-indigo-900">V</span>
          </div>
          <div className="flex flex-col">
            <h1 className="text-sm font-bold tracking-tight leading-none uppercase">VINHA</h1>
            {isAdmin && <span className="text-[8px] font-bold text-emerald-400 uppercase tracking-widest">Admin Panel</span>}
          </div>
        </div>
        <button 
          onClick={logout}
          className="p-2 rounded-full hover:bg-indigo-700 transition-colors flex items-center gap-2"
        >
          <LogOut size={18} />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-md mx-auto p-4 animate-in fade-in duration-500">
        {children}
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 glass-effect border-t border-gray-200 z-50 flex justify-around items-center h-16 px-2">
        <NavLink to="/" className={({ isActive }) => `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-indigo-700' : 'text-gray-400'}`}>
          <Home size={22} />
          <span className="text-[10px] font-medium">Início</span>
        </NavLink>
        <NavLink to="/studies" className={({ isActive }) => `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-indigo-700' : 'text-gray-400'}`}>
          <BookOpen size={22} />
          <span className="text-[10px] font-medium">Estudos</span>
        </NavLink>
        <NavLink to="/bible" className={({ isActive }) => `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-indigo-700' : 'text-gray-400'}`}>
          <BibleIcon size={22} />
          <span className="text-[10px] font-medium">Bíblia</span>
        </NavLink>
        <NavLink to="/map" className={({ isActive }) => `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-indigo-700' : 'text-gray-400'}`}>
          <MapIcon size={22} />
          <span className="text-[10px] font-medium">Mapa</span>
        </NavLink>
      </nav>
    </div>
  );
};

export default Layout;
