import { ArrowRight, MapPin } from 'lucide-react';
import { popularRoutes } from '../data/vehicles';

interface PopularRoutesProps {
  setActiveTab: (tab: string) => void;
}

export default function PopularRoutes({ setActiveTab }: PopularRoutesProps) {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-blue-50 text-blue-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Most Booked Routes
          </span>
          <h2 className="text-4xl font-black text-slate-900 mb-4">
            Popular Cargo <span className="text-orange-500">Routes</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            These routes are available with guaranteed vehicle availability and the best rates.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {popularRoutes.map((route, i) => (
            <button
              key={i}
              onClick={() => setActiveTab('book')}
              className="group bg-white border border-slate-100 hover:border-orange-200 rounded-2xl p-6 text-left transition-all duration-300 hover:shadow-xl hover:shadow-orange-50 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-100 to-red-100 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-orange-600" />
                </div>
                <span className="text-xs text-slate-400 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
                  {route.time}
                </span>
              </div>

              <div className="space-y-1 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <p className="font-bold text-slate-900 text-lg">{route.from}</p>
                </div>
                <div className="ml-1 border-l-2 border-dashed border-slate-200 h-3" />
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full" />
                  <p className="font-bold text-slate-900 text-lg">{route.to}</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{route.distance} km</p>
                  <p className="text-xs text-green-600 font-semibold">Guaranteed Availability</p>
                </div>
                <div className="flex items-center gap-1 text-orange-500 group-hover:gap-2 transition-all">
                  <span className="text-sm font-semibold">Book Now</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-orange-50 to-red-50 border border-orange-100 rounded-3xl p-8 text-center">
          <h3 className="text-2xl font-bold text-slate-900 mb-2">Don't see your route? 🗺️</h3>
          <p className="text-slate-500 mb-6">We cover 500+ cities across India. Enter your origin and destination for instant quotes.</p>
          <button
            onClick={() => setActiveTab('book')}
            className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-orange-200 hover:-translate-y-0.5"
          >
            Book Custom Route →
          </button>
        </div>
      </div>
    </section>
  );
}
