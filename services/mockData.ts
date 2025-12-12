import { Club, Reservation, User, SportType } from '../types';

const CLUBS: Club[] = [
  {
    id: '1',
    name: 'Club Central',
    description: 'El club más completo de la ciudad con instalaciones de primer nivel. Ideal para torneos y práctica profesional.',
    address: 'Av. Libertador 1234',
    city: 'Buenos Aires',
    openingHours: { open: '08:00', close: '23:00' },
    services: ['Parking', 'WiFi', 'Vestuarios', 'Bar', 'Tienda Deportiva'],
    logoUrl: 'https://picsum.photos/100/100?random=1',
    coverUrl: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&q=80&w=800',
    images: [
        'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.8,
    reviews: [
      { id: 'r1', author: 'Juan P.', rating: 5, comment: 'Excelentes canchas de tenis.', date: '2023-10-15' },
      { id: 'r2', author: 'Maria L.', rating: 4, comment: 'Buen ambiente, pero el bar cierra temprano.', date: '2023-11-02' }
    ],
    courts: [
      { id: 'c1', name: 'Cancha 1 (Central)', sport: 'Tennis', surface: 'Polvo de ladrillo', pricePerHour: 5000, isIndoor: false },
      { id: 'c2', name: 'Cancha 2', sport: 'Tennis', surface: 'Cemento', pricePerHour: 4500, isIndoor: true },
      { id: 'c3', name: 'Padel Pro 1', sport: 'Padel', surface: 'Sintético', pricePerHour: 6000, isIndoor: true },
    ]
  },
  {
    id: '2',
    name: 'Distrito Fútbol',
    description: 'Complejo dedicado exclusivamente al fútbol 5 y 7. El mejor césped sintético de la zona.',
    address: 'Calle 45, Nro 800',
    city: 'La Plata',
    openingHours: { open: '16:00', close: '24:00' },
    services: ['Parking', 'Parrillas', 'Vestuarios'],
    logoUrl: 'https://picsum.photos/100/100?random=2',
    coverUrl: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&q=80&w=800',
    images: [
        'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.5,
    reviews: [
      { id: 'r3', author: 'Carlos M.', rating: 5, comment: 'El césped es impecable.', date: '2023-12-01' }
    ],
    courts: [
      { id: 'c4', name: 'Cancha F5 A', sport: 'Soccer', surface: 'Sintético Premium', pricePerHour: 8000, isIndoor: false },
      { id: 'c5', name: 'Cancha F5 B', sport: 'Soccer', surface: 'Sintético Standard', pricePerHour: 7000, isIndoor: false },
    ]
  },
  {
    id: '3',
    name: 'Smash Point',
    description: 'Especialistas en deportes de raqueta. Clases, torneos y alquiler de canchas.',
    address: 'Ruta 2, Km 40',
    city: 'Mar del Plata',
    openingHours: { open: '09:00', close: '22:00' },
    services: ['WiFi', 'Cafetería', 'Alquiler de equipos'],
    logoUrl: 'https://picsum.photos/100/100?random=3',
    coverUrl: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&q=80&w=800',
    images: [
        'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1626224583764-84786c71971e?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1587384474964-3a06ce1ce699?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.2,
    reviews: [],
    courts: [
      { id: 'c6', name: 'Padel Blue', sport: 'Padel', surface: 'Alfombra', pricePerHour: 5500, isIndoor: true },
      { id: 'c7', name: 'Squash 1', sport: 'Squash', surface: 'Parquet', pricePerHour: 4000, isIndoor: true },
      { id: 'c9', name: 'Tenis Clay 1', sport: 'Tennis', surface: 'Polvo de ladrillo', pricePerHour: 4800, isIndoor: false },
    ]
  },
    {
    id: '4',
    name: 'Basket Zone',
    description: 'El templo del baloncesto. Canchas de parquet flotante NBA.',
    address: 'Zona Norte',
    city: 'Rosario',
    openingHours: { open: '10:00', close: '22:00' },
    services: ['Aire Acondicionado', 'Vestuarios VIP'],
    logoUrl: 'https://picsum.photos/100/100?random=4',
    coverUrl: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&q=80&w=800',
    images: [
        'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1519861531473-920026393112?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.9,
    reviews: [],
    courts: [
      { id: 'c8', name: 'Court MJ', sport: 'Basketball', surface: 'Parquet', pricePerHour: 6000, isIndoor: true },
    ]
  }
];

// Default reservations if localStorage is empty
const DEFAULT_RESERVATIONS: Reservation[] = [
  {
    id: 'res1',
    clubId: '1',
    courtId: 'c1',
    clubName: 'Club Central',
    courtName: 'Cancha 1 (Central)',
    date: '2024-05-20',
    startTime: '18:00',
    price: 5000,
    status: 'completed'
  },
  {
    id: 'res2',
    clubId: '2',
    courtId: 'c4',
    clubName: 'Distrito Fútbol',
    courtName: 'Cancha F5 A',
    date: '2024-11-15',
    startTime: '20:00',
    price: 8000,
    status: 'confirmed'
  }
];

// Load reservations from LocalStorage to persist data across reloads
let RESERVATIONS: Reservation[] = (() => {
  try {
    const saved = localStorage.getItem('court_connect_reservations');
    return saved ? JSON.parse(saved) : DEFAULT_RESERVATIONS;
  } catch (e) {
    console.error("Failed to load reservations", e);
    return DEFAULT_RESERVATIONS;
  }
})();

const MOCK_USER: User = {
  id: 'u1',
  name: 'Alex Jugador',
  email: 'alex@example.com',
  profileImage: null,
  favoriteClubIds: ['1'],
  points: 340,
  level: 'Amateur',
  matchesPlayed: 12
};

export const getClubs = (): Promise<Club[]> => {
  return new Promise((resolve) => setTimeout(() => resolve(CLUBS), 300));
};

export const getClubById = (id: string): Promise<Club | undefined> => {
  return new Promise((resolve) => setTimeout(() => resolve(CLUBS.find(c => c.id === id)), 300));
};

export const getUser = (): Promise<User> => {
  return new Promise((resolve) => setTimeout(() => resolve(MOCK_USER), 200));
};

export const getUserReservations = (): Promise<Reservation[]> => {
  // Always verify if we have fresher data in localStorage just in case of tab sync issues,
  // though in this SPA context, the memory variable is primary.
  try {
      const saved = localStorage.getItem('court_connect_reservations');
      if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.length > RESERVATIONS.length) {
              RESERVATIONS = parsed;
          }
      }
  } catch (e) {
      // ignore
  }

  // Return a copy sorted to avoid mutating the source of truth in place
  const sorted = [...RESERVATIONS].sort((a,b) => b.date.localeCompare(a.date));
  return new Promise((resolve) => setTimeout(() => resolve(sorted), 300));
};

export const toggleFavoriteClub = (clubId: string): Promise<boolean> => {
  // Mock logic
  if (MOCK_USER.favoriteClubIds.includes(clubId)) {
    MOCK_USER.favoriteClubIds = MOCK_USER.favoriteClubIds.filter(id => id !== clubId);
    return Promise.resolve(false);
  } else {
    MOCK_USER.favoriteClubIds.push(clubId);
    return Promise.resolve(true);
  }
};

export const createReservation = (reservation: Omit<Reservation, 'id' | 'status'>): Promise<Reservation> => {
  const newRes: Reservation = {
    ...reservation,
    id: Math.random().toString(36).substr(2, 9),
    status: 'confirmed'
  };
  
  // Update memory
  RESERVATIONS.push(newRes);
  
  // Update storage
  try {
      localStorage.setItem('court_connect_reservations', JSON.stringify(RESERVATIONS));
  } catch (e) {
      console.error("Error saving reservation", e);
  }

  // Simulating points add
  MOCK_USER.points += 50;
  MOCK_USER.matchesPlayed += 1;
  return Promise.resolve(newRes);
};

export const updateUserProfileImage = (url: string): Promise<void> => {
    MOCK_USER.profileImage = url;
    return Promise.resolve();
}

export const getUniqueCities = (): Promise<string[]> => {
    const cities = Array.from(new Set(CLUBS.map(c => c.city)));
    return Promise.resolve(cities.sort());
};

export const searchClubs = (
  term: string, 
  sport: SportType | 'All' = 'All', 
  city: string = 'All', 
  sortBy: 'relevance' | 'rating' | 'distance' = 'relevance',
  address: string = ''
): Promise<Club[]> => {
  return new Promise((resolve) => {
    let results = CLUBS;
    
    // Filter by Sport
    if (sport && sport !== 'All') {
      results = results.filter(club => club.courts.some(c => c.sport === sport));
    }
    
    // Filter by City
    if (city && city !== 'All') {
      results = results.filter(club => club.city === city);
    }

    // Filter by Address (New)
    if (address) {
        const lowerAddress = address.toLowerCase();
        results = results.filter(club => club.address.toLowerCase().includes(lowerAddress));
    }

    // Filter by Term (General Search)
    if (term) {
      const lowerTerm = term.toLowerCase();
      results = results.filter(club => 
        club.name.toLowerCase().includes(lowerTerm) || 
        club.city.toLowerCase().includes(lowerTerm) ||
        club.address.toLowerCase().includes(lowerTerm)
      );
    }
    
    // Sorting Logic
    results = [...results]; // Shallow copy for sorting
    if (sortBy === 'rating') {
        results.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'distance') {
        // Mock distance: simply shuffle or sort by ID for now since we lack coords
        results.sort((a, b) => a.id.localeCompare(b.id)); 
    }

    setTimeout(() => resolve(results), 300);
  });
};