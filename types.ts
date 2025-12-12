export type SportType = 'Tennis' | 'Padel' | 'Soccer' | 'Basketball' | 'Squash';

export interface Review {
  id: string;
  author: string;
  rating: number; // 1-5
  comment: string;
  date: string;
}

export interface Court {
  id: string;
  name: string;
  sport: SportType;
  surface: string; // e.g., "Clay", "Hard", "Grass", "Synthetic"
  pricePerHour: number;
  isIndoor: boolean;
}

export interface Club {
  id: string;
  name: string;
  description: string;
  address: string;
  city: string;
  openingHours: {
    open: string; // "08:00"
    close: string; // "23:00"
  };
  services: string[]; // "WiFi", "Parking", "Showers"
  logoUrl: string;
  coverUrl: string;
  images: string[];
  rating: number;
  reviews: Review[];
  courts: Court[];
}

export interface Reservation {
  id: string;
  clubId: string;
  courtId: string;
  clubName: string;
  courtName: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:00
  price: number;
  status: 'confirmed' | 'cancelled' | 'completed';
}

export type UserLevel = 'Rookie' | 'Amateur' | 'Pro' | 'Elite';

export interface User {
  id: string;
  name: string;
  email: string;
  profileImage: string | null;
  favoriteClubIds: string[];
  points: number;
  level: UserLevel;
  matchesPlayed: number;
}