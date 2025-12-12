import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, MapPin, Star, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { Club, SportType } from '../types';
import { searchClubs, getUniqueCities } from '../services/mockData';

const Explore: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const getInitialSport = (param: string | null): SportType | 'All' => {
      if (!param) return 'All';
      // Robust handling for Spanish legacy URLs
      if (param === 'Tenis') return 'Tennis';
      if (param === 'Fútbol') return 'Soccer';
      return param as SportType;
  };

  const [term, setTerm] = useState(searchParams.get('q') || '');
  const [selectedSport, setSelectedSport] = useState<SportType | 'All'>(getInitialSport(searchParams.get('sport')));
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [addressFilter, setAddressFilter] = useState<string>('');
  const [sortBy, setSortBy] = useState<'relevance' | 'rating' | 'distance'>('relevance');
  
  const [clubs, setClubs] = useState<Club[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // Load available cities on mount
  useEffect(() => {
      getUniqueCities().then(setCities);
  }, []);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      const results = await searchClubs(term, selectedSport, selectedCity, sortBy, addressFilter);
      setClubs(results);
      setLoading(false);
    };
    const debounce = setTimeout(fetch, 300);
    return () => clearTimeout(debounce);
  }, [term, selectedSport, selectedCity, sortBy, addressFilter]);

  const toggleSport = (sport: SportType | 'All') => {
      setSelectedSport(sport);
      setSearchParams({ q: term, sport });
  }

  const filters: { value: SportType | 'All', label: string }[] = [
      { value: 'All', label: 'Todos' },
      { value: 'Tennis', label: 'Tenis' },
      { value: 'Padel', label: 'Padel' },
      { value: 'Soccer', label: 'Fútbol' },
      { value: 'Basketball', label: 'Básquet' },
      { value: 'Squash', label: 'Squash' },
  ];

  return (
    <div className="min-h-full bg-slate-50 pb-28 pt-12">
      <div className="px-6 mb-6">
          <h1 className="text-3xl font-bold text-slate-900 mb-6">Explorar</h1>
          
          {/* Search Input & Filter Toggle */}
          <div className="flex gap-3 mb-6">
              <div className="relative flex-1">
                 <input 
                    type="text" 
                    placeholder="Buscar por nombre o zona..." 
                    value={term}
                    onChange={(e) => setTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl border-none shadow-sm text-slate-900 font-medium bg-white placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-100 transition-all"
                 />
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              </div>
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className={`w-14 shrink-0 rounded-2xl flex items-center justify-center transition-all ${
                    showFilters 
                    ? 'bg-slate-900 text-white shadow-md' 
                    : 'bg-white text-slate-500 shadow-sm border border-slate-100 hover:border-indigo-200'
                }`}
              >
                  <SlidersHorizontal size={20} />
              </button>
          </div>

          {/* Expanded Filters Section */}
          {showFilters && (
              <div className="flex flex-col gap-4 mb-6 animate-fade-in bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative">
                        <label className="text-[10px] font-bold text-slate-400 uppercase mb-1.5 block tracking-wider">Ciudad</label>
                        <div className="relative">
                            <select 
                                value={selectedCity} 
                                onChange={(e) => setSelectedCity(e.target.value)}
                                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 appearance-none focus:outline-none focus:border-indigo-300 transition-colors"
                            >
                                <option value="All">Todas</option>
                                {cities.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                            <ChevronDown size={14} className="absolute right-3 top-1/2 mt-0.5 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        </div>
                    </div>

                    <div className="relative">
                        <label className="text-[10px] font-bold text-slate-400 uppercase mb-1.5 block tracking-wider">Ordenar por</label>
                        <div className="relative">
                            <select 
                                value={sortBy} 
                                onChange={(e) => setSortBy(e.target.value as any)}
                                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 appearance-none focus:outline-none focus:border-indigo-300 transition-colors"
                            >
                                <option value="relevance">Relevancia</option>
                                <option value="rating">Mejor Calificados</option>
                                <option value="distance">Distancia</option>
                            </select>
                            <ChevronDown size={14} className="absolute right-3 top-1/2 mt-0.5 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        </div>
                    </div>
                  </div>

                  {/* Address Filter */}
                  <div className="relative">
                      <label className="text-[10px] font-bold text-slate-400 uppercase mb-1.5 block tracking-wider">Dirección / Calle</label>
                      <input 
                          type="text" 
                          placeholder="Ej. Av. Libertador"
                          value={addressFilter}
                          onChange={(e) => setAddressFilter(e.target.value)}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-indigo-300 transition-colors"
                      />
                  </div>
              </div>
          )}

          {/* Sport Filter Pills */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            {filters.map((filter) => (
                <button
                    key={filter.value}
                    onClick={() => toggleSport(filter.value)}
                    className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border shadow-sm ${
                        selectedSport === filter.value 
                        ? 'bg-slate-900 text-white border-slate-900 scale-105' 
                        : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-200 hover:text-indigo-600'
                    }`}
                >
                    {filter.label}
                </button>
            ))}
         </div>
      </div>

      <div className="px-6 space-y-6">
         {loading ? (
             <div className="flex justify-center py-10">
                 <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
             </div>
         ) : clubs.length > 0 ? (
             clubs.map(club => (
                 <div 
                    key={club.id} 
                    onClick={() => navigate(`/club/${club.id}`)}
                    className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-slate-100"
                 >
                    <div className="relative h-48">
                        <img src={club.coverUrl} alt={club.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-4 left-4 text-white">
                             <h3 className="font-bold text-xl leading-tight mb-1">{club.name}</h3>
                             <div className="flex items-center text-xs font-medium text-white/80">
                                <MapPin size={12} className="mr-1"/> {club.city}
                             </div>
                        </div>
                        <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1 border border-white/20">
                            <Star size={12} className="text-yellow-400 fill-yellow-400" />
                            <span className="text-xs font-bold text-white">{club.rating}</span>
                        </div>
                    </div>
                    <div className="p-4 flex items-center justify-between">
                         <div className="flex gap-2">
                            {club.courts.map((c, i) => i < 3 && (
                                <span key={i} className="text-[10px] font-bold bg-slate-50 text-slate-500 px-2 py-1 rounded-md border border-slate-100">
                                    {c.sport}
                                </span>
                            ))}
                         </div>
                         <span className="text-sm font-bold text-indigo-600 group-hover:underline">Ver detalles</span>
                    </div>
                 </div>
             ))
         ) : (
            <div className="text-center py-20 opacity-50">
                <p>No se encontraron clubes con estos filtros.</p>
            </div>
         )}
      </div>
    </div>
  );
};

export default Explore;