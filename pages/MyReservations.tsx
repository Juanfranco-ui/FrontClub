import React, { useEffect, useState } from 'react';
import { getUserReservations } from '../services/mockData';
import { Reservation } from '../types';
import { Clock, CalendarCheck } from 'lucide-react';

const MyReservations: React.FC = () => {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

  useEffect(() => {
    getUserReservations().then(setReservations);
  }, []);

  const now = new Date();
  
  const filteredReservations = reservations.filter(r => {
    const rDate = new Date(r.date + 'T' + r.startTime);
    return activeTab === 'upcoming' ? rDate >= now : rDate < now;
  });

  return (
    <div className="min-h-screen px-6 pt-12 pb-24 bg-slate-50">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Mis Turnos</h1>

      {/* Tabs */}
      <div className="flex p-1 bg-white rounded-xl mb-6 shadow-sm border border-slate-100">
        {(['upcoming', 'past'] as const).map((tab) => (
            <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 rounded-lg text-xs font-bold capitalize transition-all ${
                    activeTab === tab 
                    ? 'bg-slate-900 text-white shadow-md' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
            >
                {tab === 'upcoming' ? 'Próximos' : 'Historial'}
            </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredReservations.length > 0 ? (
          filteredReservations.map((res) => (
            <div key={res.id} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex gap-4 animate-fade-in">
               {/* Date Box */}
               <div className={`flex flex-col items-center justify-center w-14 h-14 rounded-xl shrink-0 font-bold ${
                   activeTab === 'upcoming' ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-500'
               }`}>
                   <span className="text-lg leading-none">{new Date(res.date).getDate()}</span>
                   <span className="text-[10px] uppercase">{new Date(res.date).toLocaleString('es-ES', { month: 'short' }).slice(0,3)}</span>
               </div>
               
               <div className="flex-1">
                   <div className="flex justify-between items-start">
                        <h3 className="font-bold text-slate-900 leading-tight mb-1">{res.clubName}</h3>
                        <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">${res.price}</span>
                   </div>
                   <p className="text-xs text-slate-500 font-medium mb-3">{res.courtName}</p>
                   <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                        <Clock size={12} /> {res.startTime} hs
                        {activeTab === 'upcoming' && (
                             <span className="ml-auto text-green-600 bg-green-50 px-2 py-0.5 rounded text-[10px] font-bold uppercase">Confirmado</span>
                        )}
                   </div>
               </div>
            </div>
          ))
        ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400">
                    <CalendarCheck size={24} />
                </div>
                <p className="text-slate-500 font-medium text-sm">No tienes reservas {activeTab === 'upcoming' ? 'pendientes' : 'anteriores'}.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default MyReservations;