import { useState } from 'react';
import { Star, Shield, CheckCircle, Package, Ruler, AlertCircle } from 'lucide-react';
import { vehicles, cargoTypes } from '../data/vehicles';
import { Vehicle } from '../data/types';

interface VehiclesPageProps {
  setActiveTab: (tab: string) => void;
  setSelectedVehicle: (v: Vehicle) => void;
}

const typeFilters = [
  { id: 'all', label: 'All Vehicles' },
  { id: 'mini-truck', label: 'Mini Van' },
  { id: 'truck', label: 'Truck' },
  { id: 'heavy-truck', label: 'Heavy Truck' },
  { id: 'trailer', label: 'Trailer' },
  { id: 'container', label: 'Container' },
  { id: 'refrigerated', label: 'Reefer' },
];

export default function VehiclesPage({ setActiveTab, setSelectedVehicle }: VehiclesPageProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedCargo, setSelectedCargo] = useState<string | null>(null);

  const filtered = vehicles.filter(v =>
    activeFilter === 'all' ? true : v.type === activeFilter
  );

  const handleBook = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setActiveTab('book');
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 py-14 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Our Vehicle Fleet 🚛
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            From mini vans for city deliveries to 25-ton trailers for heavy industry — 
            find the perfect vehicle for your cargo.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Cargo Type Selector */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">Filter by Cargo Type</p>
          <div className="flex flex-wrap gap-2">
            {cargoTypes.map(ct => (
              <button
                key={ct.id}
                onClick={() => setSelectedCargo(selectedCargo === ct.id ? null : ct.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
                  selectedCargo === ct.id
                    ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-200'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-orange-300'
                }`}
              >
                <span>{ct.icon}</span>
                {ct.label}
              </button>
            ))}
          </div>
        </div>

        {/* Vehicle Type Filter */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">Filter by Vehicle Type</p>
          <div className="flex flex-wrap gap-2">
            {typeFilters.map(f => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
                  activeFilter === f.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Vehicle Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(vehicle => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} onBook={handleBook} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-slate-700 mb-2">No vehicles found</h3>
            <p className="text-slate-500">Try changing your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}

function VehicleCard({ vehicle, onBook }: { vehicle: Vehicle; onBook: (v: Vehicle) => void }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
      vehicle.available
        ? 'border-slate-100 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-50 hover:-translate-y-1'
        : 'border-slate-100 opacity-75'
    }`}>
      {/* Card Top */}
      <div className="relative p-6 pb-0">
        {!vehicle.available && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-red-50 text-red-600 text-xs font-semibold px-2.5 py-1 rounded-full border border-red-100">
            <AlertCircle className="w-3 h-3" />
            Unavailable
          </div>
        )}
        {vehicle.available && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-green-50 text-green-600 text-xs font-semibold px-2.5 py-1 rounded-full border border-green-100">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            Available Now
          </div>
        )}

        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0">
            {vehicle.icon}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-slate-900 text-lg leading-tight">{vehicle.name}</h3>
            <p className="text-slate-500 text-sm mt-0.5 line-clamp-2">{vehicle.description}</p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-4 mt-4">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-bold text-slate-700">{vehicle.rating}</span>
            <span className="text-xs text-slate-400">({vehicle.totalTrips.toLocaleString()} trips)</span>
          </div>
          {vehicle.driver.verified && (
            <div className="flex items-center gap-1 text-xs text-green-600">
              <CheckCircle className="w-3.5 h-3.5" />
              Verified Driver
            </div>
          )}
        </div>
      </div>

      {/* Specs */}
      <div className="px-6 py-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <Package className="w-4 h-4 text-orange-500 mx-auto mb-1" />
            <p className="text-xs text-slate-500">Capacity</p>
            <p className="text-sm font-bold text-slate-800">{vehicle.capacity}</p>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <Shield className="w-4 h-4 text-blue-500 mx-auto mb-1" />
            <p className="text-xs text-slate-500">Max Weight</p>
            <p className="text-sm font-bold text-slate-800">{vehicle.maxWeight}</p>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <Ruler className="w-4 h-4 text-purple-500 mx-auto mb-1" />
            <p className="text-xs text-slate-500">Dimension</p>
            <p className="text-xs font-bold text-slate-800">{vehicle.dimensions}</p>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="px-6 pb-4">
        <div className="flex flex-wrap gap-1.5">
          {vehicle.features.map((f, i) => (
            <span key={i} className="text-xs bg-orange-50 text-orange-700 border border-orange-100 px-2.5 py-1 rounded-full font-medium">
              {f}
            </span>
          ))}
        </div>
      </div>

      {/* Expandable: Driver + Best For */}
      {expanded && (
        <div className="px-6 pb-4 space-y-4 border-t border-slate-100 pt-4">
          {/* Driver Info */}
          <div className="flex items-center gap-3 bg-blue-50 rounded-xl p-3">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              {vehicle.driver.avatar}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <p className="text-sm font-bold text-slate-800">{vehicle.driver.name}</p>
                {vehicle.driver.verified && <Shield className="w-3.5 h-3.5 text-blue-500" />}
              </div>
              <p className="text-xs text-slate-500">{vehicle.driver.experience} exp · {vehicle.driver.trips.toLocaleString()} trips · ⭐ {vehicle.driver.rating}</p>
            </div>
          </div>
          {/* Best For */}
          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">Best For</p>
            <div className="flex flex-wrap gap-1.5">
              {vehicle.bestFor.map((b, i) => (
                <span key={i} className="text-xs bg-purple-50 text-purple-700 border border-purple-100 px-2.5 py-1 rounded-full">
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Pricing & Action */}
      <div className="px-6 pb-6">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs text-slate-500">Base Fare + Per Km</p>
            <p className="text-lg font-black text-slate-900">
              ₹{vehicle.baseFare}
              <span className="text-sm font-normal text-slate-500"> + ₹{vehicle.pricePerKm}/km</span>
            </p>
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-blue-600 hover:text-blue-700 font-medium underline"
          >
            {expanded ? 'Show Less' : 'More Info'}
          </button>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onBook(vehicle)}
            disabled={!vehicle.available}
            className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${
              vehicle.available
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 shadow-md shadow-orange-200 hover:shadow-lg hover:-translate-y-0.5'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            {vehicle.available ? 'Book This Vehicle' : 'Unavailable'}
          </button>
        </div>
      </div>
    </div>
  );
}
