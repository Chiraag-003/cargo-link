import { useState } from 'react';
import type { VehicleType, LoadType } from '../types';

interface BookerDashboardProps {
  onTrack: (id: string) => void;
}

const VEHICLE_TYPES: VehicleType[] = [
  { id: 'tempo', name: 'Mini Tempo', capacity: '500 kg', image: '🛻', pricePerKm: 15, description: 'Small loads, city deliveries' },
  { id: 'pickup', name: 'Pickup Truck', capacity: '1 ton', image: '🚚', pricePerKm: 20, description: 'Medium loads, local transport' },
  { id: 'truck', name: 'Medium Truck', capacity: '5 tons', image: '🚛', pricePerKm: 35, description: 'Standard cargo transport' },
  { id: 'heavy', name: 'Heavy Truck', capacity: '10 tons', image: '🚛', pricePerKm: 55, description: 'Heavy cargo, long distances' },
  { id: 'trailer', name: 'Trailer', capacity: '20 tons', image: '🏎️', pricePerKm: 75, description: 'Industrial loads, bulk transport' },
  { id: 'container', name: 'Container', capacity: '25 tons', image: '📦', pricePerKm: 90, description: 'Shipping containers, export/import' },
];

const LOAD_TYPES: LoadType[] = [
  { id: 'general', name: 'General Goods', icon: '📦' },
  { id: 'furniture', name: 'Furniture', icon: '🪑' },
  { id: 'electronics', name: 'Electronics', icon: '💻' },
  { id: 'food', name: 'Food & Perishables', icon: '🍎' },
  { id: 'construction', name: 'Construction Material', icon: '🧱' },
  { id: 'machinery', name: 'Machinery', icon: '⚙️' },
  { id: 'textiles', name: 'Textiles & Garments', icon: '👕' },
  { id: 'agriculture', name: 'Agricultural Products', icon: '🌾' },
  { id: 'hazardous', name: 'Hazardous Material', icon: '☢️' },
  { id: 'pharma', name: 'Pharmaceuticals', icon: '💊' },
];

const LOCATIONS = [
  'Mumbai Central Warehouse',
  'Delhi NCR Logistics Hub',
  'Bangalore Industrial Area',
  'Chennai Port',
  'Hyderabad Distribution Center',
  'Pune MIDC',
  'Ahmedabad Textile Market',
  'Kolkata Dockyard',
  'Jaipur Transport Nagar',
  'Lucknow Freight Terminal',
];

export default function BookerDashboard({ onTrack }: BookerDashboardProps) {
  const [step, setStep] = useState(1);
  const [selectedLoadType, setSelectedLoadType] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [weight, setWeight] = useState('');
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [scheduledDate, setScheduledDate] = useState('');
  const [isBooking, setIsBooking] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  const [bookingId, setBookingId] = useState('');

  const distance = pickup && dropoff ? Math.floor(Math.random() * 400) + 50 : 0;
  const vehicle = VEHICLE_TYPES.find(v => v.id === selectedVehicle);
  const price = vehicle ? Math.round(vehicle.pricePerKm * distance * 1.15) : 0;

  const handleBook = () => {
    setIsBooking(true);
    setTimeout(() => {
      const id = 'CC-' + Math.random().toString(36).substring(2, 8).toUpperCase();
      setBookingId(id);
      setIsBooking(false);
      setIsBooked(true);
    }, 2000);
  };

  const canProceedStep1 = selectedLoadType && weight;
  const canProceedStep2 = selectedVehicle;
  const canBook = pickup && dropoff;

  if (isBooked) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-emerald-50 to-green-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 sm:p-12 max-w-md w-full text-center shadow-2xl border border-green-100">
          <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-200">
            <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</h2>
          <p className="text-gray-500 mb-4">Your shipment has been booked successfully.</p>
          <div className="bg-gray-50 rounded-2xl p-4 mb-6">
            <p className="text-sm text-gray-500">Booking ID</p>
            <p className="text-2xl font-mono font-bold text-gray-900">{bookingId}</p>
            <div className="mt-3 flex items-center justify-center gap-4 text-sm">
              <span className="text-gray-500">💰 ₹{price.toLocaleString()}</span>
              <span className="text-gray-500">📏 {distance} km</span>
            </div>
            <div className="mt-2 text-sm text-amber-600 font-medium">
              🔍 Searching for nearby drivers...
            </div>
          </div>
          <button
            onClick={() => onTrack(bookingId)}
            className="w-full py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all cursor-pointer"
          >
            📍 Track Your Shipment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Book a Cargo Vehicle</h1>
          <p className="text-gray-500 mt-2">Get transparent pricing and verified drivers in minutes</p>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center justify-center mb-10">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                step >= s
                  ? 'bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-lg shadow-orange-200'
                  : 'bg-gray-200 text-gray-500'
              }`}>
                {step > s ? '✓' : s}
              </div>
              {s < 3 && (
                <div className={`w-16 sm:w-24 h-1 mx-1 rounded-full transition-all ${
                  step > s ? 'bg-gradient-to-r from-amber-400 to-orange-500' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
          <span className="ml-4 text-sm text-gray-500 font-medium">
            Step {step} of 3 — {step === 1 ? 'Load Details' : step === 2 ? 'Select Vehicle' : 'Route & Confirm'}
          </span>
        </div>

        {/* Step 1: Load Details */}
        {step === 1 && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6">What are you shipping?</h2>
            
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-3">Load Type</label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {LOAD_TYPES.map((lt) => (
                  <button
                    key={lt.id}
                    onClick={() => setSelectedLoadType(lt.id)}
                    className={`p-3 rounded-2xl border-2 text-center transition-all cursor-pointer ${
                      selectedLoadType === lt.id
                        ? 'border-orange-400 bg-orange-50 shadow-md'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-2xl block mb-1">{lt.icon}</span>
                    <span className="text-xs font-medium text-gray-700">{lt.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-3">Estimated Weight</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {['< 500 kg', '500 kg - 1 ton', '1 - 5 tons', '5 - 10 tons', '10 - 20 tons', '20+ tons', 'Not sure'].map((w) => (
                  <button
                    key={w}
                    onClick={() => setWeight(w)}
                    className={`px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all cursor-pointer ${
                      weight === w
                        ? 'border-orange-400 bg-orange-50 text-orange-700'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => canProceedStep1 && setStep(2)}
              className={`w-full py-4 rounded-2xl font-semibold text-lg transition-all cursor-pointer ${
                canProceedStep1
                  ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-orange-200 hover:shadow-orange-300'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              Choose Vehicle →
            </button>
          </div>
        )}

        {/* Step 2: Vehicle Selection */}
        {step === 2 && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-2">Choose Your Vehicle</h2>
            <p className="text-gray-500 text-sm mb-6">Based on your load, here are the best options</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {VEHICLE_TYPES.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedVehicle(v.id)}
                  className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                    selectedVehicle === v.id
                      ? 'border-orange-400 bg-orange-50 shadow-lg'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">{v.image}</span>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900">{v.name}</h3>
                      <p className="text-sm text-gray-500">{v.description}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-lg">
                          ⚖️ {v.capacity}
                        </span>
                        <span className="text-xs font-semibold text-green-600">
                          ₹{v.pricePerKm}/km
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="px-6 py-4 rounded-2xl font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-all cursor-pointer"
              >
                ← Back
              </button>
              <button
                onClick={() => canProceedStep2 && setStep(3)}
                className={`flex-1 py-4 rounded-2xl font-semibold text-lg transition-all cursor-pointer ${
                  canProceedStep2
                    ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-orange-200'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Set Route →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Route & Confirm */}
        {step === 3 && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Set Pickup & Drop-off</h2>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <span className="inline-flex items-center gap-1">📍 Pickup Location</span>
                </label>
                <select
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-400 focus:ring-0 outline-none text-gray-700 bg-gray-50"
                >
                  <option value="">Select pickup point</option>
                  {LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              {/* Visual connector */}
              <div className="flex justify-center">
                <div className="w-0.5 h-8 bg-gray-300 rounded-full" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <span className="inline-flex items-center gap-1">🏁 Drop-off Location</span>
                </label>
                <select
                  value={dropoff}
                  onChange={(e) => setDropoff(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-400 focus:ring-0 outline-none text-gray-700 bg-gray-50"
                >
                  <option value="">Select drop-off point</option>
                  {LOCATIONS.filter(l => l !== pickup).map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  📅 Schedule (Optional)
                </label>
                <input
                  type="date"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-400 focus:ring-0 outline-none text-gray-700 bg-gray-50"
                />
              </div>
            </div>

            {/* Price Estimate */}
            {canBook && (
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-6 mb-6 border border-orange-100">
                <h3 className="text-sm font-semibold text-orange-700 mb-3">Price Estimate</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500">Distance</p>
                    <p className="text-lg font-bold text-gray-900">{distance} km</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Vehicle</p>
                    <p className="text-lg font-bold text-gray-900">{vehicle?.name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Est. Time</p>
                    <p className="text-lg font-bold text-gray-900">{Math.ceil(distance / 40)} hrs</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Total Price</p>
                    <p className="text-2xl font-extrabold text-orange-600">₹{price.toLocaleString()}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-3">* Includes service fee & GST. No hidden charges.</p>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setStep(2)}
                className="px-6 py-4 rounded-2xl font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-all cursor-pointer"
              >
                ← Back
              </button>
              <button
                onClick={handleBook}
                disabled={!canBook || isBooking}
                className={`flex-1 py-4 rounded-2xl font-semibold text-lg transition-all cursor-pointer ${
                  canBook && !isBooking
                    ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg shadow-green-200 hover:shadow-green-300'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                {isBooking ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Booking...
                  </span>
                ) : (
                  `Confirm Booking — ₹${price.toLocaleString()}`
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
