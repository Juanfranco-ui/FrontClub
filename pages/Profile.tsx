import React, { useState, useEffect } from 'react';
import { Camera, Settings, Trophy, Activity, Award, LogOut } from 'lucide-react';
import { getUser, updateUserProfileImage } from '../services/mockData';
import { User } from '../types';
import { Link } from 'react-router-dom';

const Profile: React.FC = () => {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        getUser().then(setUser);
    }, []);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = (event) => {
                if (event.target?.result && typeof event.target.result === 'string') {
                    updateUserProfileImage(event.target.result).then(() => {
                        setUser(prev => prev ? {...prev, profileImage: event.target?.result as string} : null);
                    });
                }
            };
            reader.readAsDataURL(e.target.files[0]);
        }
    };

    if (!user) return <div className="p-10 text-center">Cargando...</div>;

    const stats = [
        { label: 'Puntos', value: user.points, icon: Trophy, color: 'text-yellow-500', bg: 'bg-yellow-50' },
        { label: 'Partidos', value: user.matchesPlayed, icon: Activity, color: 'text-blue-500', bg: 'bg-blue-50' },
        { label: 'Nivel', value: user.level, icon: Award, color: 'text-purple-500', bg: 'bg-purple-50' },
    ];

    return (
        <div className="min-h-screen bg-slate-50 px-6 pt-12 pb-32 font-sans">
            <div className="flex justify-between items-start mb-8">
                <h1 className="text-2xl font-bold text-slate-900">Perfil</h1>
                <Link to="/terms" className="p-2 bg-white rounded-full text-slate-400 shadow-sm border border-slate-100 hover:text-slate-900">
                    <Settings size={20} />
                </Link>
            </div>

            {/* Avatar Section */}
            <div className="flex flex-col items-center mb-10">
                <div className="relative mb-4">
                    <div className="w-28 h-28 rounded-full p-1 border-4 border-white shadow-lg relative overflow-hidden bg-slate-200">
                        {user.profileImage ? (
                             <img src={user.profileImage} alt="Profile" className="w-full h-full object-cover rounded-full" />
                        ) : (
                             <div className="w-full h-full flex items-center justify-center bg-indigo-100 text-indigo-400 font-bold text-3xl">
                                 {user.name.charAt(0)}
                             </div>
                        )}
                    </div>
                    <label className="absolute bottom-0 right-0 p-2 bg-slate-900 text-white rounded-full cursor-pointer shadow-md hover:scale-105 transition-transform">
                        <Camera size={16} />
                        <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                    </label>
                </div>
                <h2 className="text-xl font-bold text-slate-900">{user.name}</h2>
                <p className="text-slate-500 text-sm">{user.email}</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-3 mb-8">
                {stats.map((stat) => (
                    <div key={stat.label} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center gap-2">
                        <div className={`p-2 rounded-full ${stat.bg} ${stat.color}`}>
                            <stat.icon size={18} />
                        </div>
                        <span className="font-bold text-slate-900 text-lg">{stat.value}</span>
                        <span className="text-[10px] uppercase font-bold text-slate-400">{stat.label}</span>
                    </div>
                ))}
            </div>

            {/* Menu */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                {[
                    { label: 'Historial de Partidos', path: '/reservations' },
                    { label: 'Métodos de Pago', path: '#' },
                    { label: 'Notificaciones', path: '#' },
                    { label: 'Ayuda', path: '#' },
                ].map((item, idx) => (
                    <Link 
                        key={idx} 
                        to={item.path}
                        className="flex items-center justify-between p-4 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors"
                    >
                        <span className="font-medium text-slate-700 text-sm">{item.label}</span>
                        <span className="text-slate-300">›</span>
                    </Link>
                ))}
            </div>

            <button className="flex items-center justify-center gap-2 w-full mt-8 text-red-500 font-bold text-sm py-4 hover:bg-red-50 rounded-xl transition-colors">
                <LogOut size={16} /> Cerrar Sesión
            </button>
        </div>
    );
};

export default Profile;