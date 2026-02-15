
export enum UserRole {
  USER = 'USER',
  ENGINEER = 'ENGINEER'
}

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
}

export interface Road {
  id: string;
  name: string;
  district: string;
  city: string;
  type: 'National Highway' | 'State Highway' | 'District Road' | 'Local';
  width: number; // in meters
  surface: 'Asphalt' | 'Concrete' | 'Gravel';
  condition: number; // 0-100
  capacity: number; // vehicles per hour
  lat: number;
  lng: number;
}

export interface Signal {
  id: string;
  roadId: string;
  location: string;
  currentStatus: 'GREEN' | 'RED' | 'YELLOW';
  nextChange: number; // seconds
  congestionLevel: number; // 0-100
}

export interface Bus {
  id: string;
  routeNumber: string;
  currentRoadId: string;
  nextStop: string;
  eta: number; // minutes
  lat: number;
  lng: number;
}

export interface DamageReport {
  id: string;
  roadId: string;
  severity: 'Low' | 'Medium' | 'High';
  imageUrl: string;
  description: string;
  timestamp: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}
