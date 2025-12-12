import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Bell, ChevronRight, Zap, Trophy, Calendar, X, CreditCard, CalendarCheck, Info } from 'lucide-react';
import { getClubs, getUserReservations, getUser } from '../services/mockData';
import { Reservation, Club, User } from '../types';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [upcoming, setUpcoming] = useState<Reservation | null>(null);
  const [featuredClubs, setFeaturedClubs] = useState<Club[]>([]);
  const [user, setUser] = useState<User | null>(null);
  
  // Notification Modal State
  const [showNotifications, setShowNotifications] = useState(false);

  // Ref for Categories Scroll
  const sportsScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadData = async () => {
      const [res, clubs, userData] = await Promise.all([getUserReservations(), getClubs(), getUser()]);
      const next = res
        .filter(r => r.status === 'confirmed' && new Date(r.date + 'T' + r.startTime) > new Date())
        .sort((a, b) => new Date(a.date + 'T' + a.startTime).getTime() - new Date(b.date + 'T' + b.startTime).getTime())[0];
      
      setUpcoming(next || null);
      setFeaturedClubs(clubs);
      setUser(userData);
    };
    loadData();
  }, []);

  const categories = [
      { name: 'Tenis', icon: '🎾', color: 'bg-lime-100 text-lime-700' },
      { name: 'Fútbol', icon: '⚽', color: 'bg-sky-100 text-sky-700' },
      { name: 'Padel', icon: '🏸', color: 'bg-blue-100 text-blue-700' },
      { name: 'Basket', icon: '🏀', color: 'bg-orange-100 text-orange-700' },
      { name: 'Squash', icon: '⚪', color: 'bg-slate-100 text-slate-700' },
  ];

  const getSportSlug = (name: string) => {
      switch(name) {
          case 'Fútbol': return 'Soccer';
          case 'Tenis': return 'Tennis';
          case 'Basket': return 'Basketball';
          default: return name;
      }
  };

  const handleScrollCategories = () => {
      if (sportsScrollRef.current) {
          // Scroll to the right to reveal the hidden items
          sportsScrollRef.current.scrollBy({ left: 120, behavior: 'smooth' });
      }
  };

  // Mock Notifications Data
  const notifications = [
      { 
          id: 1, 
          type: 'booking', 
          title: 'Reserva Confirmada', 
          message: 'Tu turno en Club Central está listo para hoy a las 18:00hs.', 
          time: 'Hace 5 min',
          read: false 
      },
      { 
          id: 2, 
          type: 'payment', 
          title: 'Pago Exitoso', 
          message: 'Se procesó correctamente el pago de $5000.', 
          time: 'Hace 10 min',
          read: false 
      },
      { 
          id: 3, 
          type: 'info', 
          title: 'Nuevos Horarios', 
          message: 'Smash Point ahora abre los domingos hasta las 22hs.', 
          time: 'Hace 2 horas',
          read: true 
      },
      { 
          id: 4, 
          type: 'promo', 
          title: 'Descuento Especial', 
          message: '20% OFF en canchas de fútbol si reservas antes de las 16hs.', 
          time: 'Ayer',
          read: true 
      }
  ];

  const getNotificationIcon = (type: string) => {
      switch(type) {
          case 'booking': return <CalendarCheck size={18} className="text-indigo-600" />;
          case 'payment': return <CreditCard size={18} className="text-emerald-600" />;
          case 'info': return <Info size={18} className="text-blue-500" />;
          case 'promo': return <Zap size={18} className="text-orange-500" />;
          default: return <Bell size={18} className="text-slate-500" />;
      }
  };

  const getNotificationBg = (type: string) => {
      switch(type) {
          case 'booking': return 'bg-indigo-50';
          case 'payment': return 'bg-emerald-50';
          case 'info': return 'bg-blue-50';
          case 'promo': return 'bg-orange-50';
          default: return 'bg-slate-50';
      }
  };

  return (
    <div className="bg-slate-50 min-h-full font-sans pb-32">
      
      {/* Header with inward border effect (Rounded Bottom) */}
      <div className="sticky top-0 z-20 bg-slate-50">
          <div className="bg-white px-6 pt-12 pb-6 rounded-b-[2.5rem] shadow-sm shadow-slate-200/50">
             <div className="flex justify-between items-center mb-4">
                 <div className="flex items-center gap-2 text-slate-500">
                     <MapPin size={16} className="text-indigo-600" />
                     <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">Buenos Aires</span>
                     <ChevronRight size={14} />
                 </div>
                 
                 {/* Clickable Notification Bell */}
                 <button 
                    onClick={() => setShowNotifications(true)}
                    className="relative p-2 -mr-2 hover:bg-slate-50 rounded-full transition-colors active:scale-95"
                 >
                     <Bell size={24} className="text-slate-400" />
                     <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                 </button>
             </div>
             <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Hola, {user?.name.split(' ')[0] || 'Jugador'} 👋</h1>
          </div>
      </div>

      <div className="px-6 space-y-8 mt-6">
        
        {/* Search Bar */}
        <div 
            onClick={() => navigate('/explore')}
            className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3 text-slate-400 cursor-pointer hover:border-indigo-100 transition-colors"
        >
            <Search size={20} />
            <span className="font-medium text-sm">Buscar clubes, deportes...</span>
        </div>

        {/* Categories */}
        <div>
            <div className="flex justify-between items-end mb-4">
                <h2 className="font-bold text-slate-900 text-lg">Deportes</h2>
                <button 
                    onClick={handleScrollCategories}
                    className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                >
                    Ver más
                </button>
            </div>
            <div className="relative group">
                {/* Horizontal Scroll Container */}
                <div 
                    ref={sportsScrollRef}
                    className="flex gap-4 overflow-x-auto no-scrollbar -mx-6 px-6 pb-2 scroll-smooth"
                >
                    {categories.map((cat) => (
                        <button key={cat.name} onClick={() => navigate(`/explore?sport=${getSportSlug(cat.name)}`)} className="flex flex-col items-center gap-2 min-w-[70px] group/item">
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl shadow-sm border border-white ${cat.color} transition-transform group-active/item:scale-95`}>
                                {cat.icon}
                            </div>
                            <span className="text-xs font-bold text-slate-600">{cat.name}</span>
                        </button>
                    ))}
                    {/* Larger Spacer to allow scrolling */}
                    <div className="w-6 shrink-0"></div>
                </div>
            </div>
        </div>

        {/* Upcoming Card - Gradient */}
        {upcoming && (
            <div onClick={() => navigate('/reservations')} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-xl shadow-indigo-200 cursor-pointer animate-fade-in group active:scale-[0.98] transition-transform">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Calendar size={120} />
                </div>
                <div className="p-6 relative z-10">
                    <div className="flex justify-between items-start mb-6">
                        <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold border border-white/10 uppercase tracking-wider">
                            Próximo Partido
                        </span>
                        <div className="bg-white/20 p-2 rounded-full backdrop-blur-md">
                            <ChevronRight size={16} />
                        </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-1">{upcoming.courtName}</h3>
                    <p className="text-indigo-100 font-medium text-sm mb-6">{upcoming.clubName}</p>
                    
                    <div className="flex gap-4">
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2">
                            <span className="block text-[10px] uppercase font-bold text-indigo-200">Hora</span>
                            <span className="block text-lg font-bold">{upcoming.startTime}</span>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2">
                            <span className="block text-[10px] uppercase font-bold text-indigo-200">Fecha</span>
                            <span className="block text-lg font-bold">Hoy</span>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* Gamification Teaser */}
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                    <Trophy size={20} className="fill-current" />
                </div>
                <div>
                    <h4 className="font-bold text-slate-900 text-sm">Nivel {user?.level}</h4>
                    <div className="flex items-center gap-1 text-xs text-slate-500 font-medium">
                        <Zap size={12} className="text-yellow-500 fill-current" />
                        {user?.points} puntos acumulados
                    </div>
                </div>
            </div>
            <button onClick={() => navigate('/profile')} className="text-xs font-bold text-indigo-600 hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors">
                Ver progreso
            </button>
        </div>

        {/* Popular Clubs */}
        <div>
           <div className="flex justify-between items-end mb-4 px-1">
               <h2 className="font-bold text-slate-900 text-lg">Clubes Populares</h2>
               <button onClick={() => navigate('/explore')} className="text-indigo-600 text-xs font-bold hover:underline">Ver todos</button>
           </div>
           
           <div className="flex flex-col gap-5">
              {featuredClubs.map(club => (
                 <div 
                    key={club.id}
                    onClick={() => navigate(`/club/${club.id}`)}
                    className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex gap-4 cursor-pointer hover:shadow-md transition-all active:scale-[0.99]"
                 >
                    <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                         <img src={club.coverUrl} alt={club.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 py-1">
                        <div className="flex justify-between items-start mb-1">
                             <h3 className="font-bold text-slate-900 text-base leading-tight">{club.name}</h3>
                             <span className="flex items-center text-[10px] font-bold bg-slate-50 px-1.5 py-0.5 rounded text-slate-600 border border-slate-100">
                                 ⭐ {club.rating}
                             </span>
                        </div>
                        <p className="text-slate-500 text-xs mb-3 line-clamp-1">{club.address}</p>
                        <div className="flex gap-2">
                            {club.courts.slice(0,2).map(c => (
                                <span key={c.id} className="text-[10px] font-medium bg-slate-50 text-slate-500 border border-slate-100 px-2 py-1 rounded-md">
                                    {c.sport}
                                </span>
                            ))}
                        </div>
                    </div>
                 </div>
              ))}
           </div>
        </div>

      </div>

      {/* Notifications Modal Overlay */}
      {showNotifications && (
          <div className="fixed inset-0 z-[60] flex items-end md:items-center justify-center">
              <div 
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-fade-in" 
                onClick={() => setShowNotifications(false)}
              ></div>
              
              <div className="relative w-full max-w-sm bg-white md:rounded-3xl rounded-t-3xl shadow-2xl overflow-hidden max-h-[80vh] flex flex-col animate-fade-in">
                  
                  {/* Modal Header */}
                  <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10">
                      <div>
                          <h3 className="text-xl font-bold text-slate-900">Notificaciones</h3>
                          <span className="text-xs text-slate-400 font-medium">Tienes 2 nuevas</span>
                      </div>
                      <button 
                        onClick={() => setShowNotifications(false)} 
                        className="p-2 bg-slate-50 rounded-full text-slate-400 hover:bg-slate-100 transition-colors"
                      >
                          <X size={20} />
                      </button>
                  </div>

                  {/* Modal Content */}
                  <div className="overflow-y-auto p-4 space-y-3 bg-slate-50 flex-1">
                      {notifications.map((notif) => (
                          <div key={notif.id} className={`bg-white p-4 rounded-2xl border ${notif.read ? 'border-slate-100 opacity-80' : 'border-indigo-100 shadow-sm'} flex gap-3`}>
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${getNotificationBg(notif.type)}`}>
                                  {getNotificationIcon(notif.type)}
                              </div>
                              <div className="flex-1">
                                  <div className="flex justify-between items-start mb-1">
                                      <h4 className={`text-sm font-bold ${notif.read ? 'text-slate-700' : 'text-slate-900'}`}>
                                          {notif.title}
                                      </h4>
                                      <span className="text-[10px] font-bold text-slate-400">{notif.time}</span>
                                  </div>
                                  <p className="text-xs text-slate-500 leading-relaxed">
                                      {notif.message}
                                  </p>
                              </div>
                              {!notif.read && (
                                  <div className="w-2 h-2 bg-red-500 rounded-full mt-1.5 shrink-0"></div>
                              )}
                          </div>
                      ))}
                      
                      <div className="pt-4 pb-safe text-center">
                          <button className="text-xs font-bold text-indigo-600 hover:underline">
                              Marcar todas como leídas
                          </button>
                      </div>
                  </div>
              </div>
          </div>
      )}

    </div>
  );
};

export default Home;