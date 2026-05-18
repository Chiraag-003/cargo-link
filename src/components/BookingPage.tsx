import { useState } from 'react';
import { MapPin, Calendar, Clock, Package, ChevronRight, CheckCircle, Truck, CreditCard, Shield, ArrowLeft } from 'lucide-react';
import { vehicles, cargoTypes } from '../data/vehicles';
import { Vehicle, Booking } from '../data/types';

interface BookingPageProps {
  selectedVehicle: Vehicle | null;
  setSelectedVehicle: (v: Vehicle | null) => void;
  onBookingComplete: (booking: Booking) => void;
  setActiveTab: (tab: string) => void;
}

const cities = [
  'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Kolkata',
  'Pune', 'Ahmedabad', 'Surat', 'Jaipur', 'Lucknow', 'Agra',
  'Bhubaneswar', 'Vijayawada', 'Nagpur', 'Indore', 'Coimbatore', 'Kochi'
];

function generateTrackingCode() {
  return 'CL-' + Math.random().toString(36).toUpperCase().slice(2, 8);
}

function calculateDistance(from: string, to: string): number {
  const base = (from.length + to.length) * 11 + 80;
  return Math.min(Math.max(base, 50), 900);
}

export default function BookingPage({
  selectedVehicle,
  setSelectedVehicle: _setSelectedVehicle,
  onBookingComplete,
  setActiveTab
}: BookingPageProps) {
  const [step, setStep] = useState(1);
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('09:00');
  const [cargoType, setCargoType] = useState('');
  const [cargoWeight, setCargoWeight] = useState('');
  const [cargoDesc, setCargoDesc] = useState('');
  const [localVehicle, setLocalVehicle] = useState<Vehicle | null>(selectedVehicle);
  const [paymentMethod, setPaymentMethod] = useState('online');
  const [booked, setBooked] = useState(false);
  const [currentBooking, setCurrentBooking] = useState<Booking | null>(null);

  const distance = (pickup && dropoff) ? calculateDistance(pickup, dropoff) : 0;
  const totalCost = localVehicle
    ? localVehicle.baseFare + distance * localVehicle.pricePerKm
    : 0;

  const steps = [
    { id: 1, label: 'Route & Schedule', icon: MapPin },
    { id: 2, label: 'Cargo Details', icon: Package },
    { id: 3, label: 'Choose Vehicle', icon: Truck },
    { id: 4, label: 'Payment & Confirm', icon: CreditCard },
  ];

  const canNext1 = pickup && dropoff && date && time;
  const canNext2 = cargoType && cargoWeight && cargoDesc;
  const canNext3 = !!localVehicle;

  const handleConfirmBooking = () => {
    if (!localVehicle) return;
    const booking: Booking = {
      id: 'BK-' + Date.now(),
      vehicle: localVehicle,
      pickup,
      dropoff,
      date,
      time,
      cargoType,
      cargoWeight,
      cargoDescription: cargoDesc,
      distance,
      totalCost,
      status: 'confirmed',
      trackingCode: generateTrackingCode(),
      createdAt: new Date().toISOString(),
    };
    setCurrentBooking(booking);
    onBookingComplete(booking);
    setBooked(true);
  };

  if (booked && currentBooking) {
    return <BookingSuccess booking={currentBooking} setActiveTab={setActiveTab} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 py-10 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-black text-white mb-2">Book Your Cargo Vehicle</h1>
          <p className="text-orange-100">Fast, transparent, and hassle-free booking in 4 easy steps</p>

          {/* Step Indicators */}
          <div className="flex items-center gap-0 mt-8">
            {steps.map((s, i) => {
              const Icon = s.icon;
              const isActive = step === s.id;
              const isDone = step > s.id;
              return (
                <div key={s.id} className="flex items-center flex-1">
                  <div className={`flex items-center gap-2 ${i > 0 ? '' : ''}`}>
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 transition-all ${
                      isDone ? 'bg-white text-orange-600' :
                      isActive ? 'bg-white/30 text-white border-2 border-white' :
                      'bg-white/10 text-white/50 border border-white/20'
                    }`}>
                      {isDone ? <CheckCircle className="w-5 h-5" /> : <Icon className="w-4 h-4" />}
                    </div>
                    <span className={`text-xs font-medium hidden sm:block ${
                      isActive ? 'text-white' : isDone ? 'text-orange-100' : 'text-white/50'
                    }`}>
                      {s.label}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-2 ${step > s.id ? 'bg-white' : 'bg-white/20'}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            {/* Step 1: Route */}
            {step === 1 && (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 space-y-6">
                <h2 className="text-xl font-bold text-slate-900">📍 Route & Schedule</h2>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Pickup City *</label>
                  <select
                    value={pickup}
                    onChange={e => setPickup(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  >
                    <option value="">Select pickup city</option>
                    {cities.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Delivery City *</label>
                  <select
                    value={dropoff}
                    onChange={e => setDropoff(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  >
                    <option value="">Select delivery city</option>
                    {cities.filter(c => c !== pickup).map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                {pickup && dropoff && (
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="text-sm font-semibold text-blue-800">{pickup} → {dropoff}</p>
                      <p className="text-xs text-blue-600">Estimated distance: ~{distance} km</p>
                    </div>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      <Calendar className="inline w-4 h-4 mr-1" />Pickup Date *
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={e => setDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      <Clock className="inline w-4 h-4 mr-1" />Pickup Time *
                    </label>
                    <input
                      type="time"
                      value={time}
                      onChange={e => setTime(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                    />
                  </div>
                </div>
                <button
                  onClick={() => setStep(2)}
                  disabled={!canNext1}
                  className={`w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 transition-all ${
                    canNext1
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 shadow-md hover:-translate-y-0.5'
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  Continue <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Step 2: Cargo */}
            {step === 2 && (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 space-y-6">
                <div className="flex items-center gap-3">
                  <button onClick={() => setStep(1)} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                    <ArrowLeft className="w-4 h-4 text-slate-600" />
                  </button>
                  <h2 className="text-xl font-bold text-slate-900">📦 Cargo Details</h2>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">Cargo Type *</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {cargoTypes.map(ct => (
                      <button
                        key={ct.id}
                        onClick={() => setCargoType(ct.id)}
                        className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-xs font-medium transition-all ${
                          cargoType === ct.id
                            ? 'bg-orange-50 border-orange-400 text-orange-700 shadow-sm'
                            : 'border-slate-200 text-slate-600 hover:border-orange-200'
                        }`}
                      >
                        <span className="text-xl">{ct.icon}</span>
                        {ct.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Approximate Weight (kg) *</label>
                  <input
                    type="number"
                    value={cargoWeight}
                    onChange={e => setCargoWeight(e.target.value)}
                    placeholder="e.g. 2500"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Cargo Description *</label>
                  <textarea
                    value={cargoDesc}
                    onChange={e => setCargoDesc(e.target.value)}
                    placeholder="Describe your goods — e.g. 50 cartons of electronics, fragile, please handle with care..."
                    rows={3}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 resize-none"
                  />
                </div>
                <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-4">
                  <p className="text-xs text-yellow-800 font-medium">
                    ⚠️ Accurate cargo details help us match you with the safest vehicle. All cargo is covered by our insurance policy.
                  </p>
                </div>
                <button
                  onClick={() => setStep(3)}
                  disabled={!canNext2}
                  className={`w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 transition-all ${
                    canNext2
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 shadow-md hover:-translate-y-0.5'
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  Continue <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Step 3: Vehicle */}
            {step === 3 && (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 space-y-6">
                <div className="flex items-center gap-3">
                  <button onClick={() => setStep(2)} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                    <ArrowLeft className="w-4 h-4 text-slate-600" />
                  </button>
                  <h2 className="text-xl font-bold text-slate-900">🚛 Select Vehicle</h2>
                </div>
                <div className="space-y-3">
                  {vehicles.filter(v => v.available).map(v => (
                    <button
                      key={v.id}
                      onClick={() => setLocalVehicle(v)}
                      className={`w-full text-left p-4 rounded-xl border transition-all ${
                        localVehicle?.id === v.id
                          ? 'border-orange-400 bg-orange-50 shadow-sm'
                          : 'border-slate-200 hover:border-orange-200 hover:bg-orange-50/30'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="text-3xl">{v.icon}</div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-bold text-slate-900">{v.name}</p>
                              <p className="text-xs text-slate-500">{v.capacity} · {v.dimensions}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-black text-slate-900 text-lg">
                                ₹{(v.baseFare + distance * v.pricePerKm).toLocaleString()}
                              </p>
                              <p className="text-xs text-slate-500">Total for {distance}km</p>
                            </div>
                          </div>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                          localVehicle?.id === v.id ? 'border-orange-500 bg-orange-500' : 'border-slate-300'
                        }`}>
                          {localVehicle?.id === v.id && <div className="w-2 h-2 bg-white rounded-full" />}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setStep(4)}
                  disabled={!canNext3}
                  className={`w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 transition-all ${
                    canNext3
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 shadow-md hover:-translate-y-0.5'
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  Continue to Payment <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Step 4: Payment */}
            {step === 4 && (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 space-y-6">
                <div className="flex items-center gap-3">
                  <button onClick={() => setStep(3)} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                    <ArrowLeft className="w-4 h-4 text-slate-600" />
                  </button>
                  <h2 className="text-xl font-bold text-slate-900">💳 Payment & Confirm</h2>
                </div>

                <div>
                  <p className="text-sm font-semibold text-slate-700 mb-3">Payment Method</p>
                  <div className="space-y-2">
                    {[
                      { id: 'online', label: 'Online Payment', sub: 'UPI / Cards / Net Banking', icon: '💳' },
                      { id: 'cod', label: 'Cash on Delivery', sub: 'Pay after delivery', icon: '💵' },
                      { id: 'credit', label: 'Credit Terms', sub: 'For registered businesses (30 days)', icon: '🏢' },
                    ].map(pm => (
                      <button
                        key={pm.id}
                        onClick={() => setPaymentMethod(pm.id)}
                        className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${
                          paymentMethod === pm.id ? 'border-orange-400 bg-orange-50' : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-2xl">{pm.icon}</span>
                        <div className="flex-1 text-left">
                          <p className="font-semibold text-slate-800 text-sm">{pm.label}</p>
                          <p className="text-xs text-slate-500">{pm.sub}</p>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          paymentMethod === pm.id ? 'border-orange-500 bg-orange-500' : 'border-slate-300'
                        }`}>
                          {paymentMethod === pm.id && <div className="w-2 h-2 bg-white rounded-full" />}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-green-50 border border-green-100 rounded-xl p-4 flex items-start gap-3">
                  <Shield className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-green-800">Cargo Insurance Included</p>
                    <p className="text-xs text-green-600 mt-0.5">Your shipment is insured up to ₹50 Lakhs at no extra cost.</p>
                  </div>
                </div>

                <button
                  onClick={handleConfirmBooking}
                  className="w-full py-4 rounded-xl font-bold text-base bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white transition-all shadow-md shadow-green-200 hover:shadow-lg hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  Confirm Booking — ₹{totalCost.toLocaleString()}
                </button>
              </div>
            )}
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sticky top-24">
              <h3 className="font-bold text-slate-900 mb-4">Booking Summary</h3>
              <div className="space-y-3 text-sm">
                <SummaryRow label="From" value={pickup || '—'} />
                <SummaryRow label="To" value={dropoff || '—'} />
                <SummaryRow label="Date" value={date || '—'} />
                <SummaryRow label="Time" value={time || '—'} />
                <SummaryRow label="Cargo" value={cargoType ? cargoTypes.find(c => c.id === cargoType)?.label || '—' : '—'} />
                <SummaryRow label="Weight" value={cargoWeight ? `${cargoWeight} kg` : '—'} />
                <SummaryRow label="Vehicle" value={localVehicle?.name || '—'} />
                {distance > 0 && <SummaryRow label="Distance" value={`~${distance} km`} />}
              </div>

              {localVehicle && distance > 0 && (
                <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                  <div className="flex justify-between text-sm text-slate-600">
                    <span>Base Fare</span>
                    <span>₹{localVehicle.baseFare}</span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-600">
                    <span>Distance ({distance} km × ₹{localVehicle.pricePerKm})</span>
                    <span>₹{(distance * localVehicle.pricePerKm).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-600">
                    <span>Insurance</span>
                    <span className="text-green-600 font-semibold">FREE</span>
                  </div>
                  <div className="flex justify-between font-black text-slate-900 text-base pt-2 border-t border-slate-100">
                    <span>Total</span>
                    <span className="text-orange-600">₹{totalCost.toLocaleString()}</span>
                  </div>
                </div>
              )}

              {!localVehicle && (
                <div className="mt-4 text-center py-6 bg-slate-50 rounded-xl">
                  <p className="text-slate-400 text-xs">Select a vehicle to see price breakdown</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-slate-800 text-right max-w-32 truncate">{value}</span>
    </div>
  );
}

function BookingSuccess({ booking, setActiveTab }: { booking: Booking; setActiveTab: (tab: string) => void }) {
  return (
    <div className="min-h-screen bg-slate-50 pt-20 flex items-center justify-center px-4">
      <div className="max-w-lg w-full">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-2">Booking Confirmed! 🎉</h2>
          <p className="text-slate-500 mb-6">Your cargo vehicle has been successfully booked. The driver will contact you soon.</p>

          <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5 mb-6 text-left space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-slate-500">Booking ID</span>
              <span className="text-sm font-bold text-slate-900">{booking.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-slate-500">Tracking Code</span>
              <span className="text-sm font-bold text-orange-600 font-mono">{booking.trackingCode}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-slate-500">Route</span>
              <span className="text-sm font-bold text-slate-900">{booking.pickup} → {booking.dropoff}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-slate-500">Vehicle</span>
              <span className="text-sm font-bold text-slate-900">{booking.vehicle.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-slate-500">Total Cost</span>
              <span className="text-sm font-black text-orange-600">₹{booking.totalCost.toLocaleString()}</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setActiveTab('track')}
              className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-bold text-sm hover:from-orange-600 hover:to-red-600 transition-all"
            >
              Track Shipment
            </button>
            <button
              onClick={() => setActiveTab('my-bookings')}
              className="flex-1 bg-slate-100 text-slate-700 py-3 rounded-xl font-bold text-sm hover:bg-slate-200 transition-all"
            >
              My Bookings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
