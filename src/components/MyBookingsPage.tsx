import { Package, MapPin, Clock, Truck, ChevronRight, AlertCircle } from 'lucide-react';
import { Booking } from '../data/types';

interface MyBookingsPageProps {
  bookings: Booking[];
  setActiveTab: (tab: string) => void;
}

const statusConfig = {
  pending: { label: 'Pending', color: 'text-yellow-700', bg: 'bg-yellow-50', border: 'border-yellow-200', dot: 'bg-yellow-500' },
  confirmed: { label: 'Confirmed', color: 'text-green-700', bg: 'bg-green-50', border: 'border-green-200', dot: 'bg-green-500' },
  'in-transit': { label: 'In Transit', color: 'text-blue-700', bg: 'bg-blue-50', border: 'border-blue-200', dot: 'bg-blue-500' },
  delivered: { label: 'Delivered', color: 'text-slate-700', bg: 'bg-slate-50', border: 'border-slate-200', dot: 'bg-slate-500' },
  cancelled: { label: 'Cancelled', color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200', dot: 'bg-red-500' },
};

export default function MyBookingsPage({ bookings, setActiveTab }: MyBookingsPageProps) {
  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-700 py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl font-black text-white mb-2">My Bookings 📋</h1>
          <p className="text-slate-400">Manage and track all your cargo shipments in one place</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        {bookings.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-2xl font-bold text-slate-700 mb-3">No Bookings Yet</h3>
            <p className="text-slate-500 max-w-sm mx-auto mb-8">
              You haven't made any cargo bookings. Book your first vehicle and get your goods delivered!
            </p>
            <button
              onClick={() => setActiveTab('book')}
              className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-2xl font-bold text-base hover:from-orange-600 hover:to-red-600 transition-all shadow-lg shadow-orange-200"
            >
              Book Your First Vehicle →
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
              <p className="text-slate-600 font-medium">{bookings.length} booking{bookings.length !== 1 ? 's' : ''} found</p>
              <button
                onClick={() => setActiveTab('book')}
                className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-colors"
              >
                + New Booking
              </button>
            </div>

            {bookings.map(booking => {
              const sc = statusConfig[booking.status];
              return (
                <div key={booking.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-orange-100 transition-all overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-start justify-between flex-wrap gap-4">
                      {/* Left: Vehicle + Route */}
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">
                          {booking.vehicle.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold text-slate-900">{booking.vehicle.name}</h3>
                            <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${sc.bg} ${sc.color} ${sc.border}`}>
                              <div className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
                              {sc.label}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-slate-600">
                            <MapPin className="w-3.5 h-3.5 text-green-500" />
                            <span>{booking.pickup}</span>
                            <span className="text-slate-300">→</span>
                            <MapPin className="w-3.5 h-3.5 text-red-500" />
                            <span>{booking.dropoff}</span>
                          </div>
                          <div className="flex items-center gap-4 mt-1 text-xs text-slate-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {booking.date} at {booking.time}
                            </span>
                            <span className="flex items-center gap-1">
                              <Truck className="w-3 h-3" />
                              ~{booking.distance} km
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Right: Cost + Actions */}
                      <div className="flex items-center gap-4 flex-wrap">
                        <div className="text-right">
                          <p className="text-xs text-slate-500">Total Cost</p>
                          <p className="text-xl font-black text-orange-600">₹{booking.totalCost.toLocaleString()}</p>
                          <p className="text-xs text-slate-500 font-mono">{booking.trackingCode}</p>
                        </div>
                      </div>
                    </div>

                    {/* Details Row */}
                    <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between flex-wrap gap-3">
                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <span>ID: <strong className="text-slate-700">{booking.id}</strong></span>
                        <span>Cargo: <strong className="text-slate-700 capitalize">{booking.cargoType}</strong></span>
                        <span>Weight: <strong className="text-slate-700">{booking.cargoWeight} kg</strong></span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setActiveTab('track')}
                          className="flex items-center gap-1.5 text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-100 px-3 py-2 rounded-lg font-semibold transition-colors"
                        >
                          Track <ChevronRight className="w-3 h-3" />
                        </button>
                        {booking.status === 'confirmed' && (
                          <button className="flex items-center gap-1.5 text-xs bg-red-50 hover:bg-red-100 text-red-700 border border-red-100 px-3 py-2 rounded-lg font-semibold transition-colors">
                            <AlertCircle className="w-3 h-3" />
                            Cancel
                          </button>
                        )}
                        <button className="flex items-center gap-1.5 text-xs bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 px-3 py-2 rounded-lg font-semibold transition-colors">
                          Invoice
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
