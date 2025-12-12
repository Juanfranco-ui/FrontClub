import React from 'react';
import { Home, Search, Calendar, User, Heart } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const MobileNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { icon: Home, path: '/', label: 'Inicio' },
    { icon: Search, path: '/explore', label: 'Explorar' },
    { icon: Calendar, path: '/reservations', label: 'Turnos' },
    { icon: Heart, path: '/favorites', label: 'Favoritos' },
    { icon: User, path: '/profile', label: 'Perfil' },
  ];

  return (
    <div className="absolute bottom-0 left-0 w-full bg-white border-t border-slate-100 pb-safe pt-2 px-6 z-50">
      <div className="flex justify-between items-end pb-2">
        {navItems.map((item) => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className="flex flex-col items-center gap-1 w-14 group"
          >
            <div className={`relative p-1.5 rounded-xl transition-all duration-300 ${isActive(item.path) ? '-translate-y-1' : ''}`}>
                <item.icon 
                    size={24} 
                    strokeWidth={isActive(item.path) ? 2.5 : 2}
                    className={`transition-colors duration-300 ${
                        isActive(item.path) ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'
                    }`}
                />
                {isActive(item.path) && (
                    <span className="absolute inset-0 bg-indigo-50 rounded-xl -z-10 scale-100 opacity-100 transition-transform"></span>
                )}
            </div>
            <span className={`text-[10px] font-medium transition-colors ${
                isActive(item.path) ? 'text-indigo-600' : 'text-slate-400'
            }`}>
                {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MobileNav;