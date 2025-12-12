import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Trophy } from 'lucide-react';

const Navbar: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="hidden md:flex sticky top-0 bg-white/90 backdrop-blur-md border-b border-slate-100 z-40 py-4 px-10 justify-between items-center">
      <Link to="/" className="flex items-center gap-2 text-slate-900 transition-colors hover:opacity-80">
        <div className="bg-slate-900 text-white p-2 rounded-lg">
          <Trophy size={18} strokeWidth={3} />
        </div>
        <span className="text-lg font-bold tracking-tight">CourtConnect</span>
      </Link>

      <div className="flex items-center gap-1">
        {[
            { path: '/', label: 'Inicio'},
            { path: '/explore', label: 'Explorar'},
            { path: '/reservations', label: 'Mis Turnos'},
            { path: '/favorites', label: 'Favoritos'},
        ].map(item => (
            <Link 
                key={item.path}
                to={item.path} 
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                    isActive(item.path) 
                    ? 'bg-neutral-100 text-slate-900' 
                    : 'text-slate-500 hover:text-slate-900 hover:bg-neutral-50'
                }`}
            >
                {item.label}
            </Link>
        ))}
      </div>
      
      <Link to="/profile">
         <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs hover:scale-105 transition-transform">
           AJ
         </div>
      </Link>
    </nav>
  );
};

export default Navbar;