import { useState } from 'react';
import { Search, MapPin, Clock, Package, CheckCircle, Truck, Navigation, Phone } from 'lucide-react';
import { Booking } from '../data/types';

interface TrackingPageProps {
  bookings: Booking[];
}

const mockStatuses = [
  { status: 'confirmed', label: 'Booking Confirmed', icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100', done: true },
  { status: 'in-transit', label: 'Driver En Route to Pickup', icon: Navigation, color: 'text-blue-600', bg: 'bg-blue-100', done: false },
  { status: 'loading', label: 'Cargo Being Loaded', icon: Package, color: 'text-orange-600', bg: 'bg-orange-100', done: false },
  { status: 'moving', label: 'In Transit to Destination', icon: Truck, color: 'text-purple-600', bg: 'bg-purple-100', done: false },
  { status: 'delivered', label: 'Delivered Successfully', icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100', done: false },
];

export default function TrackingPage({ bookings }: TrackingPageProps) {
  const [trackingCode, setTrackingCode] = useState('');
  const [trackedBooking, setTrackedBooking] = useState<Booking | null>(null);
  const [notFound, setNotFound] = useState(false);

  const handleTrack = () => {
    const found = bookings.find(b =>
      b.trackingCode.toLowerCase() === trackingCode.toLowerCase() ||
      b.id.toLowerCase() === trackingCode.toLowerCase()
    );
    if (found) {
      setTrackedBooking(found);
      setNotFound(false);
    } else {
      setTrackedBooking(null);
      setNotFound(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-black text-white mb-3">Live Cargo Tracking 📍</h1>
          <p className="text-blue-100 text-lg mb-8">Enter your tracking code or booking ID to see real-time updates</p>

          {/* Search */}
          <div className="bg-white rounded-2xl p-2 flex gap-2 max-w-xl mx-auto shadow-xl shadow-blue-900/20">
            <div className="flex items-center gap-2 flex-1 px-3">
              <Search className="w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={trackingCode}
                onChange={e => setTrackingCode(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleTrack()}
                placeholder="Enter tracking code (e.g. CL-ABC123)"
                className="flex-1 text-sm text-slate-700 placeholder-slate-400 outline-none"
              />
            </div>
            <button
              onClick={handleTrack}
              className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-6 py-3 rounded-xl font-bold text-sm transition-all"
            >
              Track Now
            </button>
          </div>

          {bookings.length > 0 && (
            <div className="mt-4">
              <p className="text-blue-200 text-sm mb-2">Your recent bookings:</p>
              <div className="flex flex-wrap justify-center gap-2">
                {bookings.map(b => (
                  <button
                    key={b.id}
                    onClick={() => { setTrackingCode(b.trackingCode); setTrackedBooking(b); setNotFound(false); }}
                    className="bg-white/20 hover:bg-white/30 text-white text-xs px-3 py-1.5 rounded-full font-mono border border-white/30 transition-all"
                  >
                    {b.trackingCode}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {notFound && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-slate-700 mb-2">No Shipment Found</h3>
            <p className="text-slate-500">Please check your tracking code and try again.</p>
          </div>
        )}

        {trackedBooking && (
          <div className="space-y-6">
            {/* Status Banner */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-6 text-white flex items-center justify-between flex-wrap gap-4">
              <div>
                <p className="text-green-100 text-sm font-medium">Tracking</p>
                <p className="text-2xl font-black font-mono">{trackedBooking.trackingCode}</p>
                <p className="text-green-100 text-sm mt-1">Status: <span className="font-bold text-white capitalize">{trackedBooking.status}</span></p>
              </div>
              <div className="text-right">
                <p className="text-green-100 text-sm">Booking ID</p>
                <p className="font-bold font-mono">{trackedBooking.id}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Route Info */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <h3 className="font-bold text-slate-900 mb-4">Shipment Details</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Pickup</p>
                      <p className="font-bold text-slate-800">{trackedBooking.pickup}</p>
                    </div>
                  </div>
                  <div className="ml-4 border-l-2 border-dashed border-slate-200 h-4" />
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4 text-red-600" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Delivery</p>
                      <p className="font-bold text-slate-800">{trackedBooking.dropoff}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-3">
                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-xs text-slate-500">Date</p>
                      <p className="text-sm font-bold text-slate-800">{trackedBooking.date}</p>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-xs text-slate-500">Time</p>
                      <p className="text-sm font-bold text-slate-800">{trackedBooking.time}</p>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-xs text-slate-500">Distance</p>
                      <p className="text-sm font-bold text-slate-800">~{trackedBooking.distance} km</p>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-xs text-slate-500">Total Cost</p>
                      <p className="text-sm font-bold text-orange-600">₹{trackedBooking.totalCost.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Driver Info */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <h3 className="font-bold text-slate-900 mb-4">Driver & Vehicle</h3>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    {trackedBooking.vehicle.driver.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{trackedBooking.vehicle.driver.name}</p>
                    <div className="flex items-center gap-1 text-yellow-500 text-sm">
                      ⭐ <span className="font-semibold">{trackedBooking.vehicle.driver.rating}</span>
                      <span className="text-slate-500 text-xs">· {trackedBooking.vehicle.driver.trips.toLocaleString()} trips</span>
                    </div>
                    <p className="text-xs text-slate-500">{trackedBooking.vehicle.driver.experience} experience</p>
                  </div>
                </div>
                <a
                  href={`tel:${trackedBooking.vehicle.driver.phone}`}
                  className="flex items-center gap-2 w-full bg-blue-50 hover:bg-blue-100 text-blue-700 py-3 px-4 rounded-xl font-semibold text-sm transition-colors border border-blue-100"
                >
                  <Phone className="w-4 h-4" />
                  Call Driver: {trackedBooking.vehicle.driver.phone}
                </a>

                <div className="mt-4 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{trackedBooking.vehicle.icon}</div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">{trackedBooking.vehicle.name}</p>
                      <p className="text-xs text-slate-500">{trackedBooking.vehicle.capacity} · {trackedBooking.vehicle.dimensions}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tracking Timeline */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <h3 className="font-bold text-slate-900 mb-6">Shipment Timeline</h3>
              <div className="space-y-6">
                {mockStatuses.map((s, i) => {
                  const Icon = s.icon;
                  const isActive = i === 0;
                  const isDone = trackedBooking.status === 'delivered' || i === 0;
                  return (
                    <div key={i} className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                          isDone ? s.bg : 'bg-slate-100'
                        }`}>
                          <Icon className={`w-5 h-5 ${isDone ? s.color : 'text-slate-400'}`} />
                        </div>
                        {i < mockStatuses.length - 1 && (
                          <div className={`w-0.5 h-6 mt-2 ${isDone && i < 1 ? 'bg-green-400' : 'bg-slate-200'}`} />
                        )}
                      </div>
                      <div className="flex-1 pt-2">
                        <p className={`font-semibold text-sm ${isDone ? 'text-slate-900' : 'text-slate-400'}`}>
                          {s.label}
                        </p>
                        {isDone && (
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <Clock className="w-3 h-3 text-slate-400" />
                            <p className="text-xs text-slate-500">{trackedBooking.date} at {trackedBooking.time}</p>
                          </div>
                        )}
                      </div>
                      {isActive && (
                        <span className="bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                          Current
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {!trackedBooking && !notFound && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🚛</div>
            <h3 className="text-xl font-bold text-slate-700 mb-2">Track Your Shipment</h3>
            <p className="text-slate-500 max-w-md mx-auto">
              Enter your tracking code above to get real-time updates on your cargo location, driver details, and estimated delivery time.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
