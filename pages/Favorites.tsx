import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Club, User } from '../types';
import { getClubs, getUser } from '../services/mockData';
import { Heart, MapPin, ArrowRight } from 'lucide-react';

const Favorites: React.FC = () => {
    const navigate = useNavigate();
    const [favClubs, setFavClubs] = useState<Club[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            const [user, allClubs] = await Promise.all([getUser(), getClubs()]);
            const favorites = allClubs.filter(c => user.favoriteClubIds.includes(c.id));
            setFavClubs(favorites);
            setLoading(false);
        };
        load();
    }, []);

    if (loading) return <div className="p-10 text-center">Cargando favoritos...</div>;

    return (
        <div className="min-h-screen px-4 py-8 max-w-5xl mx-auto pb-24">
            <h1 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Heart className="text-red-500 fill-current" /> Mis Clubes Favoritos
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favClubs.length > 0 ? favClubs.map(club => (
                    <div 
                        key={club.id} 
                        onClick={() => navigate(`/club/${club.id}`)}
                        className="bg-white border border-slate-100 rounded-2xl overflow-hidden hover:shadow-lg transition-all cursor-pointer group"
                    >
                        <div className="h-40 overflow-hidden relative">
                            <img src={club.coverUrl} alt={club.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        </div>
                        <div className="p-4">
                            <h3 className="font-bold text-slate-900 text-lg mb-1">{club.name}</h3>
                            <div className="flex items-center text-slate-500 text-sm mb-4">
                                <MapPin size={14} className="mr-1" />
                                <span className="truncate">{club.city}</span>
                            </div>
                            <button className="w-full py-2 rounded-lg bg-slate-50 text-primary-600 font-medium text-sm hover:bg-primary-50 transition-colors">
                                Reservar ahora
                            </button>
                        </div>
                    </div>
                )) : (
                    <div className="col-span-full text-center py-20">
                        <p className="text-slate-400 mb-4">Aún no tienes clubes favoritos.</p>
                        <button onClick={() => navigate('/explore')} className="text-primary-600 font-medium hover:underline flex items-center justify-center gap-1">
                            Explorar clubes <ArrowRight size={16}/>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Favorites;