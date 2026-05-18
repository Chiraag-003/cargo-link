import { Vehicle, CargoType } from './types';

export const vehicles: Vehicle[] = [
  {
    id: 'v1',
    name: 'Mini Cargo Van',
    type: 'mini-truck',
    capacity: '1 Ton',
    maxWeight: '1,000 kg',
    dimensions: '8ft × 5ft × 5ft',
    pricePerKm: 12,
    baseFare: 150,
    image: '🚐',
    features: ['GPS Tracking', 'Covered Cargo', 'Urban Friendly', 'Same Day'],
    rating: 4.7,
    totalTrips: 2340,
    available: true,
    icon: '🚐',
    description: 'Perfect for small shipments within city limits. Agile and efficient for urban deliveries.',
    bestFor: ['E-commerce', 'Documents', 'Small Packages', 'Furniture'],
    driver: {
      id: 'd1',
      name: 'Rajesh Kumar',
      avatar: 'RK',
      rating: 4.8,
      trips: 1240,
      verified: true,
      phone: '+91 98765 43210',
      experience: '5 years'
    }
  },
  {
    id: 'v2',
    name: 'Standard Truck',
    type: 'truck',
    capacity: '5 Tons',
    maxWeight: '5,000 kg',
    dimensions: '18ft × 7ft × 7ft',
    pricePerKm: 22,
    baseFare: 400,
    image: '🚛',
    features: ['GPS Tracking', 'Insurance', 'Loading Help', 'Intercity'],
    rating: 4.6,
    totalTrips: 5670,
    available: true,
    icon: '🚛',
    description: 'Ideal for medium-sized commercial shipments between cities. Reliable and cost-effective.',
    bestFor: ['Retail Goods', 'Machinery', 'Construction', 'Agriculture'],
    driver: {
      id: 'd2',
      name: 'Suresh Patel',
      avatar: 'SP',
      rating: 4.7,
      trips: 3200,
      verified: true,
      phone: '+91 87654 32109',
      experience: '8 years'
    }
  },
  {
    id: 'v3',
    name: 'Heavy Duty Truck',
    type: 'heavy-truck',
    capacity: '15 Tons',
    maxWeight: '15,000 kg',
    dimensions: '28ft × 8ft × 8ft',
    pricePerKm: 38,
    baseFare: 800,
    image: '🚚',
    features: ['GPS Tracking', 'Full Insurance', 'Crane Loader', 'Multi-axle'],
    rating: 4.8,
    totalTrips: 3890,
    available: true,
    icon: '🚚',
    description: 'Built for heavy industrial cargo. Handles bulk goods and large machinery with ease.',
    bestFor: ['Industrial Equipment', 'Bulk Goods', 'Steel', 'Heavy Machinery'],
    driver: {
      id: 'd3',
      name: 'Vikram Singh',
      avatar: 'VS',
      rating: 4.9,
      trips: 2100,
      verified: true,
      phone: '+91 76543 21098',
      experience: '12 years'
    }
  },
  {
    id: 'v4',
    name: 'Flatbed Trailer',
    type: 'trailer',
    capacity: '25 Tons',
    maxWeight: '25,000 kg',
    dimensions: '40ft × 8.5ft × Open',
    pricePerKm: 55,
    baseFare: 1200,
    image: '🚜',
    features: ['GPS Tracking', 'Oversize Cargo', 'Extendable Bed', 'ODC Permit'],
    rating: 4.5,
    totalTrips: 1560,
    available: false,
    icon: '🚜',
    description: 'Specialized for oversize and over-dimensional cargo (ODC). Perfect for project cargo.',
    bestFor: ['ODC Cargo', 'Wind Turbines', 'Vehicles', 'Steel Structures'],
    driver: {
      id: 'd4',
      name: 'Amitabh Sharma',
      avatar: 'AS',
      rating: 4.6,
      trips: 890,
      verified: true,
      phone: '+91 65432 10987',
      experience: '15 years'
    }
  },
  {
    id: 'v5',
    name: '20ft Container',
    type: 'container',
    capacity: '20 Tons',
    maxWeight: '20,000 kg',
    dimensions: '20ft × 8ft × 8.5ft',
    pricePerKm: 45,
    baseFare: 1000,
    image: '📦',
    features: ['Sealed Container', 'GPS Tracking', 'Port to Door', 'Customs Ready'],
    rating: 4.7,
    totalTrips: 4230,
    available: true,
    icon: '📦',
    description: 'Standard shipping container for secure long-distance and port-to-door delivery.',
    bestFor: ['Export/Import', 'Electronics', 'Textiles', 'FMCG'],
    driver: {
      id: 'd5',
      name: 'Mohammed Ali',
      avatar: 'MA',
      rating: 4.7,
      trips: 2800,
      verified: true,
      phone: '+91 54321 09876',
      experience: '10 years'
    }
  },
  {
    id: 'v6',
    name: 'Refrigerated Truck',
    type: 'refrigerated',
    capacity: '8 Tons',
    maxWeight: '8,000 kg',
    dimensions: '22ft × 7.5ft × 7ft',
    pricePerKm: 35,
    baseFare: 700,
    image: '❄️',
    features: ['Temperature Control', '-20°C to 20°C', 'Real-time Temp Log', 'FSSAI Compliant'],
    rating: 4.9,
    totalTrips: 2780,
    available: true,
    icon: '❄️',
    description: 'Cold chain logistics with precise temperature control for perishable goods.',
    bestFor: ['Pharmaceuticals', 'Food & Dairy', 'Frozen Goods', 'Chemicals'],
    driver: {
      id: 'd6',
      name: 'Priya Nair',
      avatar: 'PN',
      rating: 4.9,
      trips: 1650,
      verified: true,
      phone: '+91 43210 98765',
      experience: '7 years'
    }
  }
];

export const cargoTypes: CargoType[] = [
  { id: 'general', label: 'General Goods', icon: '📦', description: 'Regular non-hazardous cargo' },
  { id: 'electronics', label: 'Electronics', icon: '💻', description: 'Fragile electronic items' },
  { id: 'food', label: 'Food & Perishables', icon: '🥑', description: 'Temperature sensitive items' },
  { id: 'pharma', label: 'Pharmaceuticals', icon: '💊', description: 'Medical & pharma products' },
  { id: 'furniture', label: 'Furniture', icon: '🛋️', description: 'Household & office furniture' },
  { id: 'machinery', label: 'Heavy Machinery', icon: '⚙️', description: 'Industrial equipment' },
  { id: 'construction', label: 'Construction', icon: '🏗️', description: 'Building materials & tools' },
  { id: 'automotive', label: 'Automotive', icon: '🚗', description: 'Cars, bikes & spare parts' },
];

export const popularRoutes = [
  { from: 'Mumbai', to: 'Pune', distance: 150, time: '3 hrs' },
  { from: 'Delhi', to: 'Agra', distance: 210, time: '4 hrs' },
  { from: 'Bangalore', to: 'Chennai', distance: 350, time: '6 hrs' },
  { from: 'Hyderabad', to: 'Vijayawada', distance: 275, time: '5 hrs' },
  { from: 'Kolkata', to: 'Bhubaneswar', distance: 440, time: '7 hrs' },
  { from: 'Ahmedabad', to: 'Surat', distance: 265, time: '4.5 hrs' },
];

export const stats = [
  { label: 'Active Vehicles', value: '12,000+', icon: '🚛' },
  { label: 'Cities Covered', value: '500+', icon: '🏙️' },
  { label: 'Deliveries Done', value: '2.5M+', icon: '📦' },
  { label: 'Happy Clients', value: '85,000+', icon: '⭐' },
];

export const whyChooseUs = [
  {
    icon: '⚡',
    title: 'Instant Booking',
    desc: 'Book in under 2 minutes with AI-powered vehicle matching. No phone calls, no waiting.',
    color: 'from-yellow-400 to-orange-500'
  },
  {
    icon: '📍',
    title: 'Live GPS Tracking',
    desc: 'Track your cargo in real-time with precise GPS updates and ETA predictions.',
    color: 'from-blue-400 to-cyan-500'
  },
  {
    icon: '🛡️',
    title: 'Cargo Insurance',
    desc: 'Every shipment is covered with comprehensive cargo insurance up to ₹50 Lakhs.',
    color: 'from-green-400 to-emerald-500'
  },
  {
    icon: '🤝',
    title: 'Verified Drivers',
    desc: 'All drivers are background-checked, trained, and certified with 5+ years experience.',
    color: 'from-purple-400 to-violet-500'
  },
  {
    icon: '💰',
    title: 'Transparent Pricing',
    desc: 'No hidden charges. See the full cost breakdown before you confirm your booking.',
    color: 'from-pink-400 to-rose-500'
  },
  {
    icon: '📞',
    title: '24/7 Support',
    desc: 'Dedicated support team available round the clock via chat, call, or email.',
    color: 'from-indigo-400 to-blue-500'
  },
];
