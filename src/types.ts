export type Page = 'home' | 'book' | 'drive' | 'track';

export interface VehicleType {
  id: string;
  name: string;
  capacity: string;
  image: string;
  pricePerKm: number;
  description: string;
}

export interface LoadType {
  id: string;
  name: string;
  icon: string;
}

export interface Booking {
  id: string;
  pickup: string;
  dropoff: string;
  loadType: string;
  weight: string;
  vehicleType: string;
  status: 'searching' | 'driver-assigned' | 'picked-up' | 'in-transit' | 'delivered';
  driver?: Driver;
  price: number;
  distance: number;
  estimatedTime: string;
}

export interface Driver {
  id: string;
  name: string;
  rating: number;
  trips: number;
  vehicle: string;
  vehicleNumber: string;
  phone: string;
  avatar: string;
  verified: boolean;
}

export interface AvailableLoad {
  id: string;
  pickup: string;
  dropoff: string;
  loadType: string;
  weight: string;
  price: number;
  distance: number;
  postedAt: string;
}

export interface TrackingStep {
  label: string;
  status: 'completed' | 'current' | 'upcoming';
  time: string;
  description: string;
}
