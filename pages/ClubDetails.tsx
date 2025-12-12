import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Heart, Star, Check, X, Clock, DollarSign, ExternalLink, Map as MapIcon, Image, CalendarCheck, AlertCircle, CreditCard, Wallet, Banknote, Calendar } from 'lucide-react';
import { getClubById, toggleFavoriteClub, createReservation, getUser } from '../services/mockData';
import { Club, Court } from '../types';

const ClubDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [club, setClub] = useState<Club | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  // Parallax Ref
  const imageRef = useRef<HTMLImageElement>(null);
  
  // Refs for Time Drag-to-Scroll functionality
  const carouselRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  // Refs for Date Drag-to-Scroll functionality
  const dateScrollRef = useRef<HTMLDivElement>(null);
  const isDateDragging = useRef(false);
  const startDateX = useRef(0);
  const scrollDateLeft = useRef(0);
  
  // Booking State
  const [bookingModal, setBookingModal] = useState<{ open: boolean; court: Court | null; time: string | null; date: string }>({
    open: false, court: null, time: null, date: new Date().toISOString().split('T')[0]
  });
  
  // Generate next 14 days for date selector
  const nextDays = Array.from({ length: 14 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() + i);
      return {
          fullDate: d.toISOString().split('T')[0],
          dayName: i === 0 ? 'Hoy' : d.toLocaleDateString('es-ES', { weekday: 'short' }).replace('.', ''),
          dayNumber: d.getDate()
      };
  });
  
  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'wallet' | 'cash'>('card');
  
  // Confirmation Modal State
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  // Success Feedback State
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (id) {
      getClubById(id).then(c => setClub(c || null));
      getUser().then(u => {
        if (u.favoriteClubIds.includes(id)) setIsFavorite(true);
      });
    }
  }, [id]);

  // Parallax Effect
  useEffect(() => {
    const container = document.getElementById('app-container');
    if (!container) return;

    const handleScroll = () => {
      if (imageRef.current) {
        // Move image down at 50% speed of scroll to create depth
        // Since container scrolls up, moving image down keeps it in view longer
        imageRef.current.style.transform = `translateY(${container.scrollTop * 0.5}px)`;
      }
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleFavorite = async () => {
    if (!club) return;
    setIsFavorite(!isFavorite);
    await toggleFavoriteClub(club.id);
  };

  // Logic for dynamic pricing based on peak hours
  const calculateDynamicPrice = (basePrice: number, time: string | null) => {
      if (!time) return basePrice;
      const hour = parseInt(time.split(':')[0]);
      
      // Example Logic: High demand from 17:00 onwards (+20% price)
      if (hour >= 17) {
          return basePrice * 1.2;
      }
      return basePrice;
  };

  const handleInitialBookingClick = () => {
      if (!bookingModal.time) return; // Prevent if no time selected
      setShowConfirmModal(true);
  };

  const executeReservation = async () => {
    if (!club || !bookingModal.court || !bookingModal.time) return;
    
    // Intelligent Date Logic
    let finalDate = bookingModal.date;
    const now = new Date();
    const [hours] = bookingModal.time.split(':').map(Number);
    
    // Create a date object for the selected slot
    const slotDate = new Date(finalDate);
    slotDate.setHours(hours, 0, 0, 0);
    
    // Check if slot is in the past relative to now (simple check, realistically needs more validation)
    // If selecting today and time is passed, logic might need adjustment, but assuming valid future selection for now.
    
    const finalPrice = calculateDynamicPrice(bookingModal.court.pricePerHour, bookingModal.time);

    await createReservation({
      clubId: club.id,
      courtId: bookingModal.court.id,
      clubName: club.name,
      courtName: bookingModal.court.name,
      date: finalDate,
      startTime: bookingModal.time,
      price: finalPrice
    });
    
    setShowConfirmModal(false);
    setBookingModal({ ...bookingModal, open: false });
    
    // Show success feedback
    setShowSuccess(true);

    // Delay navigation to show the success message
    setTimeout(() => {
        navigate('/reservations');
    }, 2000);
  };

  // --- Time Selector Mouse Event Handlers ---
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!carouselRef.current) return;
    isDragging.current = true;
    startX.current = e.pageX - carouselRef.current.offsetLeft;
    scrollLeft.current = carouselRef.current.scrollLeft;
    carouselRef.current.style.scrollBehavior = 'auto';
    carouselRef.current.style.scrollSnapType = 'none';
  };

  const handleMouseLeave = () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    if (carouselRef.current) {
        carouselRef.current.style.scrollBehavior = 'smooth';
        carouselRef.current.style.scrollSnapType = 'x mandatory';
    }
  };

  const handleMouseUp = () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    if (carouselRef.current) {
        carouselRef.current.style.scrollBehavior = 'smooth';
        carouselRef.current.style.scrollSnapType = 'x mandatory';
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !carouselRef.current) return;
    e.preventDefault();
    const x = e.pageX - carouselRef.current.offsetLeft;
    const walk = (x - startX.current) * 1; 
    carouselRef.current.scrollLeft = scrollLeft.current - walk;
  };

  // --- Date Selector Mouse Event Handlers ---
  const handleDateMouseDown = (e: React.MouseEvent) => {
    if (!dateScrollRef.current) return;
    isDateDragging.current = true;
    startDateX.current = e.pageX - dateScrollRef.current.offsetLeft;
    scrollDateLeft.current = dateScrollRef.current.scrollLeft;
    dateScrollRef.current.style.scrollBehavior = 'auto';
    dateScrollRef.current.style.scrollSnapType = 'none';
  };

  const handleDateMouseLeave = () => {
    if (!isDateDragging.current) return;
    isDateDragging.current = false;
    if (dateScrollRef.current) {
        dateScrollRef.current.style.scrollBehavior = 'smooth';
        // Optional: restore snap if you want dates to snap
        // dateScrollRef.current.style.scrollSnapType = 'x mandatory'; 
    }
  };

  const handleDateMouseUp = () => {
    if (!isDateDragging.current) return;
    isDateDragging.current = false;
    if (dateScrollRef.current) {
        dateScrollRef.current.style.scrollBehavior = 'smooth';
    }
  };

  const handleDateMouseMove = (e: React.MouseEvent) => {
    if (!isDateDragging.current || !dateScrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - dateScrollRef.current.offsetLeft;
    const walk = (x - startDateX.current) * 1; 
    dateScrollRef.current.scrollLeft = scrollDateLeft.current - walk;
  };


  const getPaymentLabel = (method: string) => {
      switch(method) {
          case 'card': return 'Tarjeta';
          case 'wallet': return 'Billetera Virtual';
          case 'cash': return 'Efectivo en Club';
          default: return method;
      }
  };

  if (!club) return <div className="h-full flex items-center justify-center"><div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div></div>;

  const currentPrice = bookingModal.court ? calculateDynamicPrice(bookingModal.court.pricePerHour, bookingModal.time) : 0;
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(club.name + ' ' + club.city)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="bg-slate-50 min-h-full font-sans relative">
        
      {/* Top Image Area */}
      <div 
        className="h-[35vh] relative cursor-pointer animate-fade-in overflow-hidden" 
        onClick={() => setSelectedImage(club.coverUrl)}
      >
         <img 
            ref={imageRef}
            src={club.coverUrl} 
            alt={club.name} 
            className="w-full h-full object-cover will-change-transform" 
         />
         <div className="absolute inset-0 bg-black/20"></div>
         
         <div className="absolute top-0 w-full p-6 pt-safe flex justify-between items-center text-white z-10" onClick={(e) => e.stopPropagation()}>
             <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center hover:bg-black/40 transition-colors">
                 <ArrowLeft size={20} />
             </button>
             <button onClick={handleToggleFavorite} className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center hover:bg-black/40 transition-colors">
                 <Heart size={20} className={isFavorite ? "fill-red-500 text-red-500" : "text-white"} />
             </button>
         </div>
      </div>

      {/* Content Sheet */}
      <div 
        className="relative -mt-10 bg-slate-50 rounded-t-[2.5rem] px-6 pt-8 pb-32 min-h-[70vh] animate-fade-in"
        style={{ animationDelay: '100ms', animationFillMode: 'both' }}
      >
          {/* Handle bar decor */}
          <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto mb-6"></div>

          <div className="flex justify-between items-start mb-6">
              <div>
                  <h1 className="text-2xl font-bold text-slate-900 mb-2">{club.name}</h1>
                  <div className="flex items-center text-slate-500 text-sm">
                      <MapPin size={14} className="mr-1 text-slate-400" />
                      {club.address}
                  </div>
              </div>
              <div className="flex flex-col items-end">
                  <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg border border-yellow-100">
                      <Star size={14} className="fill-yellow-400 text-yellow-400" />
                      <span className="text-xs font-bold text-yellow-700">{club.rating}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1">{club.reviews.length} reseñas</span>
              </div>
          </div>

          <div className="space-y-8">
              
              {/* Gallery Section */}
              {club.images && club.images.length > 0 && (
                  <div>
                      <h2 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                          <Image size={16} className="text-indigo-600"/> Galería
                      </h2>
                      <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x">
                          {club.images.map((img, idx) => (
                              <div 
                                key={idx} 
                                onClick={() => setSelectedImage(img)}
                                className="w-40 h-28 shrink-0 rounded-xl overflow-hidden snap-center border border-slate-200 cursor-zoom-in active:scale-95 transition-transform"
                              >
                                  <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                              </div>
                          ))}
                      </div>
                  </div>
              )}

              {/* Description */}
              <div>
                  <h2 className="font-bold text-slate-900 mb-3">Sobre el club</h2>
                  <p className="text-slate-500 text-sm leading-relaxed line-clamp-3">{club.description}</p>
              </div>

              {/* Services */}
              <div>
                  <h2 className="font-bold text-slate-900 mb-3">Servicios</h2>
                  <div className="flex flex-wrap gap-2">
                      {club.services.map(s => (
                          <span key={s} className="px-3 py-1.5 bg-white border border-slate-100 rounded-full text-xs font-medium text-slate-600 shadow-sm">
                              {s}
                          </span>
                      ))}
                  </div>
              </div>
              
              {/* Embedded Map */}
              <div>
                  <h2 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                      <MapIcon size={16} className="text-indigo-600"/> Ubicación
                  </h2>
                  <div className="w-full h-48 rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-slate-100">
                        <iframe
                            width="100%"
                            height="100%"
                            src={mapUrl}
                            title="Club Location"
                            frameBorder="0"
                            scrolling="no"
                            loading="lazy"
                            style={{ filter: 'grayscale(0%)' }}
                        ></iframe>
                  </div>
                  <p className="text-xs text-slate-400 mt-2 text-center">{club.address}, {club.city}</p>
              </div>

              {/* Courts List */}
              <div>
                  <h2 className="font-bold text-slate-900 mb-4">Canchas Disponibles</h2>
                  <div className="space-y-3">
                      {club.courts.map((court, idx) => (
                          <div 
                            key={court.id} 
                            onClick={() => setBookingModal({ ...bookingModal, open: true, court, time: '18:00' })}
                            className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-center cursor-pointer active:scale-[0.98] transition-all hover:shadow-md hover:border-indigo-100 animate-fade-in"
                            style={{ animationDelay: `${200 + idx * 100}ms`, animationFillMode: 'both' }}
                          >
                              <div>
                                  <h3 className="font-bold text-slate-900">{court.name}</h3>
                                  <div className="flex gap-2 mt-1">
                                      <span className="text-[10px] font-medium text-slate-500 bg-slate-50 px-2 py-0.5 rounded">{court.surface}</span>
                                      <span className="text-[10px] font-medium text-slate-500 bg-slate-50 px-2 py-0.5 rounded">{court.isIndoor ? 'Techada' : 'Aire libre'}</span>
                                  </div>
                              </div>
                              <div 
                                className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold"
                              >
                                  ${court.pricePerHour}
                              </div>
                          </div>
                      ))}
                  </div>
              </div>
          </div>
      </div>

      {/* Fullscreen Image Viewer */}
      {selectedImage && (
          <div 
              className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center animate-fade-in"
              onClick={() => setSelectedImage(null)}
          >
              <button 
                className="absolute top-6 right-6 text-white/70 hover:text-white p-2 rounded-full bg-white/10 backdrop-blur-md transition-colors z-10"
                onClick={() => setSelectedImage(null)}
              >
                  <X size={24} />
              </button>
              
              <img 
                  src={selectedImage} 
                  alt="Fullscreen view" 
                  className="max-w-full max-h-[100dvh] object-contain p-2 shadow-2xl"
                  onClick={(e) => e.stopPropagation()} 
              />
          </div>
      )}

      {/* Booking Sheet Modal */}
      {bookingModal.open && bookingModal.court && (
          <div className="absolute inset-0 z-[60] flex items-end justify-center">
              <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setBookingModal({...bookingModal, open: false})}></div>
              <div className="relative bg-white w-full rounded-t-[2rem] p-6 pb-safe animate-fade-in shadow-2xl max-h-[90vh] overflow-y-auto no-scrollbar">
                  <div className="flex justify-between items-center mb-6 sticky top-0 bg-white z-20 pb-2">
                      <div>
                          <span className="text-xs font-bold text-slate-400 uppercase">Confirmar Reserva</span>
                          <h3 className="text-xl font-bold text-slate-900">{bookingModal.court.name}</h3>
                      </div>
                      <button onClick={() => setBookingModal({...bookingModal, open: false})} className="p-2 bg-slate-50 rounded-full text-slate-400 hover:bg-slate-100 transition-colors">
                          <X size={20}/>
                      </button>
                  </div>
                  
                  <div className="space-y-6 mb-8">
                      {/* Date Selector */}
                      <div>
                          <label className="block text-xs font-bold text-slate-700 mb-3 flex items-center gap-1">
                              <Calendar size={12} className="text-indigo-600"/> Fecha
                          </label>
                          <div 
                            ref={dateScrollRef}
                            onMouseDown={handleDateMouseDown}
                            onMouseLeave={handleDateMouseLeave}
                            onMouseUp={handleDateMouseUp}
                            onMouseMove={handleDateMouseMove}
                            className="flex gap-2 overflow-x-auto no-scrollbar pb-2 cursor-grab active:cursor-grabbing select-none"
                          >
                              {nextDays.map((day) => (
                                  <button
                                      key={day.fullDate}
                                      onClick={() => setBookingModal({ ...bookingModal, date: day.fullDate })}
                                      className={`flex flex-col items-center justify-center w-14 h-16 rounded-xl border shrink-0 transition-all ${
                                          bookingModal.date === day.fullDate
                                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-md transform scale-105'
                                          : 'bg-white text-slate-500 border-slate-200 hover:border-indigo-200'
                                      }`}
                                  >
                                      <span className="text-[10px] font-bold uppercase pointer-events-none">{day.dayName}</span>
                                      <span className="text-lg font-bold pointer-events-none">{day.dayNumber}</span>
                                  </button>
                              ))}
                          </div>
                      </div>

                      {/* Time Selector */}
                      <div>
                           <label className="block text-xs font-bold text-slate-700 mb-3 flex items-center gap-1">
                               <Clock size={12} className="text-indigo-600"/> Horario
                           </label>
                           
                           <div 
                                ref={carouselRef}
                                onMouseDown={handleMouseDown}
                                onMouseLeave={handleMouseLeave}
                                onMouseUp={handleMouseUp}
                                onMouseMove={handleMouseMove}
                                className="flex gap-3 overflow-x-auto px-1 py-1 snap-x scroll-smooth no-scrollbar cursor-grab active:cursor-grabbing select-none"
                           >
                               {['14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'].map(t => {
                                   const isPeak = parseInt(t.split(':')[0]) >= 17;
                                   const slotPrice = bookingModal.court ? calculateDynamicPrice(bookingModal.court.pricePerHour, t) : 0;
                                   
                                   return (
                                       <button 
                                          key={t}
                                          onClick={() => setBookingModal({...bookingModal, time: t})}
                                          className={`snap-center shrink-0 flex flex-col items-center justify-center w-[5rem] h-[5.5rem] rounded-2xl border transition-all ${
                                              bookingModal.time === t 
                                              ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-200 scale-105' 
                                              : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
                                          }`}
                                       >
                                           <span className="text-sm font-bold pointer-events-none">{t}</span>
                                           <span className={`text-[10px] font-medium my-1 pointer-events-none ${bookingModal.time === t ? 'text-indigo-200' : 'text-slate-400'}`}>
                                               ${slotPrice.toFixed(0)}
                                           </span>
                                           {isPeak && (
                                               <span className={`text-[8px] uppercase px-1.5 py-0.5 rounded-full font-bold pointer-events-none ${bookingModal.time === t ? 'bg-white/20' : 'bg-orange-100 text-orange-600'}`}>
                                                   Alta
                                               </span>
                                           )}
                                       </button>
                                   );
                               })}
                               <div className="w-2 shrink-0" />
                           </div>
                           
                           <p className="text-[10px] text-slate-400 mt-2 px-1">
                               * Desliza para ver más horarios disponibles.
                           </p>
                      </div>

                      {/* Payment Method Selector */}
                      <div>
                          <label className="block text-xs font-bold text-slate-700 mb-3">Método de Pago</label>
                          <div className="grid grid-cols-3 gap-3">
                              <button
                                  onClick={() => setPaymentMethod('card')}
                                  className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all active:scale-95 ${
                                      paymentMethod === 'card'
                                      ? 'bg-indigo-50 border-indigo-600 text-indigo-700 shadow-sm'
                                      : 'bg-white border-slate-200 text-slate-400 hover:border-indigo-200 hover:text-indigo-500'
                                  }`}
                              >
                                  <CreditCard size={20} />
                                  <span className="text-[10px] font-bold">Tarjeta</span>
                              </button>
                              <button
                                  onClick={() => setPaymentMethod('wallet')}
                                  className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all active:scale-95 ${
                                      paymentMethod === 'wallet'
                                      ? 'bg-indigo-50 border-indigo-600 text-indigo-700 shadow-sm'
                                      : 'bg-white border-slate-200 text-slate-400 hover:border-indigo-200 hover:text-indigo-500'
                                  }`}
                              >
                                  <Wallet size={20} />
                                  <span className="text-[10px] font-bold">Billetera</span>
                              </button>
                              <button
                                  onClick={() => setPaymentMethod('cash')}
                                  className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all active:scale-95 ${
                                      paymentMethod === 'cash'
                                      ? 'bg-indigo-50 border-indigo-600 text-indigo-700 shadow-sm'
                                      : 'bg-white border-slate-200 text-slate-400 hover:border-indigo-200 hover:text-indigo-500'
                                  }`}
                              >
                                  <Banknote size={20} />
                                  <span className="text-[10px] font-bold">Efectivo</span>
                              </button>
                          </div>
                      </div>

                      {/* Price Estimate */}
                      <div className="bg-slate-50 p-4 rounded-xl flex justify-between items-center border border-slate-100">
                          <div>
                              <div className="flex items-center gap-2 text-slate-600 text-sm font-medium">
                                  <DollarSign size={16} /> Total estimado
                              </div>
                              {bookingModal.time && parseInt(bookingModal.time.split(':')[0]) >= 17 && (
                                  <span className="text-[10px] text-orange-500 font-bold animate-pulse">Tarifa pico aplicada (+20%)</span>
                              )}
                          </div>
                          
                          <div className="text-right">
                              <span className="block text-2xl font-bold text-slate-900">
                                  ${currentPrice.toFixed(0)}
                              </span>
                          </div>
                      </div>
                  </div>

                  <button 
                      onClick={handleInitialBookingClick}
                      disabled={!bookingModal.time}
                      className={`w-full py-4 rounded-xl font-bold text-base shadow-xl transition-all active:scale-[0.98] ${
                          bookingModal.time 
                          ? 'bg-indigo-600 text-white shadow-indigo-200 hover:bg-indigo-700' 
                          : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                      }`}
                  >
                      {bookingModal.time ? 'Confirmar y Pagar' : 'Selecciona un horario'}
                  </button>
              </div>
          </div>
      )}

      {/* Confirmation Modal Overlay */}
      {showConfirmModal && bookingModal.court && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-6">
              <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-fade-in" onClick={() => setShowConfirmModal(false)}></div>
              
              <div className="bg-white w-full max-w-sm rounded-3xl p-6 relative z-10 shadow-2xl animate-fade-in transform transition-all scale-100 border border-slate-100">
                  <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center mb-4 mx-auto text-indigo-600">
                      <AlertCircle size={28} />
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 text-center mb-2">¿Confirmar reserva?</h3>
                  <p className="text-slate-500 text-sm text-center mb-6">Por favor revisa los detalles antes de continuar.</p>
                  
                  <div className="bg-slate-50 rounded-2xl p-4 mb-6 space-y-3 border border-slate-100">
                      <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-slate-400 uppercase">Cancha</span>
                          <span className="text-sm font-bold text-slate-700">{bookingModal.court.name}</span>
                      </div>
                      <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-slate-400 uppercase">Fecha</span>
                          <span className="text-sm font-bold text-slate-700">
                              {new Date(bookingModal.date).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })}
                          </span>
                      </div>
                      <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-slate-400 uppercase">Horario</span>
                          <div className="flex items-center gap-1">
                              <Clock size={12} className="text-indigo-500"/>
                              <span className="text-sm font-bold text-slate-700">{bookingModal.time}</span>
                          </div>
                      </div>
                      <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-slate-400 uppercase">Pago con</span>
                          <span className="text-sm font-bold text-slate-700 capitalize">{getPaymentLabel(paymentMethod)}</span>
                      </div>
                      <div className="w-full h-px bg-slate-200 my-2"></div>
                      <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-slate-400 uppercase">Total a pagar</span>
                          <span className="text-lg font-bold text-slate-900">${currentPrice.toFixed(0)}</span>
                      </div>
                  </div>
                  
                  <div className="flex gap-3">
                      <button 
                          onClick={() => setShowConfirmModal(false)}
                          className="flex-1 py-3 rounded-xl font-bold text-slate-500 bg-slate-100 hover:bg-slate-200 transition-colors"
                      >
                          Cancelar
                      </button>
                      <button 
                          onClick={executeReservation}
                          className="flex-1 py-3 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-colors active:scale-[0.98]"
                      >
                          ¡Sí, reservar!
                      </button>
                  </div>
              </div>
          </div>
      )}

      {/* Success Feedback Overlay */}
      {showSuccess && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-6">
              <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-fade-in"></div>
              <div className="bg-white relative z-10 rounded-3xl p-8 flex flex-col items-center shadow-2xl animate-fade-in transform scale-100 max-w-xs w-full">
                  <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6 shadow-sm">
                      <Check size={40} strokeWidth={4} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2 text-center">¡Reserva Exitosa!</h3>
                  <p className="text-slate-500 text-sm text-center">Tu cancha está lista. Te enviamos la confirmación a tu perfil.</p>
              </div>
          </div>
      )}

    </div>
  );
};

export default ClubDetails;