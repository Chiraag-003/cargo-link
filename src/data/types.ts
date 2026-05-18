export type VehicleType = 'mini-truck' | 'truck' | 'heavy-truck' | 'trailer' | 'container' | 'refrigerated';

export interface Vehicle {
  id: string;
  name: string;
  type: VehicleType;
  capacity: string;
  maxWeight: string;
  dimensions: string;
  pricePerKm: number;
  baseFare: number;
  image: string;
  features: string[];
  rating: number;
  totalTrips: number;
  available: boolean;
  driver: Driver;
  icon: string;
  description: string;
  bestFor: string[];
}

export interface Driver {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  trips: number;
  verified: boolean;
  phone: string;
  experience: string;
}

export interface BookingStep {
  id: number;
  label: string;
  completed: boolean;
}

export interface Booking {
  id: string;
  vehicle: Vehicle;
  pickup: string;
  dropoff: string;
  date: string;
  time: string;
  cargoType: string;
  cargoWeight: string;
  cargoDescription: string;
  distance: number;
  totalCost: number;
  status: 'pending' | 'confirmed' | 'in-transit' | 'delivered' | 'cancelled';
  trackingCode: string;
  createdAt: string;
}

export interface CargoType {
  id: string;
  label: string;
  icon: string;
  description: string;
}
