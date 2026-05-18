import { ArrowRight, Shield, Clock, MapPin, Star, ChevronDown } from 'lucide-react';
import { stats } from '../data/vehicles';

interface HeroSectionProps {
  setActiveTab: (tab: string) => void;
}

export default function HeroSection({ setActiveTab }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-orange-900 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, white 2px, transparent 0)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 text-orange-300 px-4 py-2 rounded-full text-sm font-medium">
              <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></span>
              India's #1 Cargo Booking Platform
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-black text-white leading-tight">
                Book Cargo Vehicles
                <span className="block mt-1 bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                  As Easy As a Cab
                </span>
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed max-w-lg">
                No more phone calls, no more guessing prices. Get instant quotes, real-time tracking, 
                and verified drivers for all your cargo needs — in just 2 minutes.
              </p>
            </div>

            {/* Problems Solved Pills */}
            <div className="flex flex-wrap gap-2">
              {['✅ Instant Price', '✅ No Haggling', '✅ Live Tracking', '✅ Insured Cargo'].map(item => (
                <span key={item} className="bg-white/10 text-white text-sm px-3 py-1.5 rounded-full border border-white/20">
                  {item}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setActiveTab('book')}
                className="group flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:-translate-y-1"
              >
                Book Now — It's Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => setActiveTab('vehicles')}
                className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-2xl text-lg font-semibold transition-all backdrop-blur-sm"
              >
                View Vehicles
              </button>
            </div>

            {/* Trust Signals */}
            <div className="flex items-center gap-6 pt-2">
              <div className="flex -space-x-2">
                {['RK', 'SP', 'VS', 'MA'].map((init, i) => (
                  <div key={i} className={`w-9 h-9 rounded-full border-2 border-slate-700 flex items-center justify-center text-xs font-bold text-white ${
                    ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-pink-500'][i]
                  }`}>
                    {init}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-white font-bold text-sm ml-1">4.9</span>
                </div>
                <p className="text-slate-400 text-xs">Trusted by 85,000+ businesses</p>
              </div>
            </div>
          </div>

          {/* Right: Quick Booking Widget */}
          <div className="lg:justify-self-end w-full max-w-md">
            <div className="bg-white rounded-3xl shadow-2xl shadow-black/40 overflow-hidden">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 px-6 py-4">
                <h3 className="text-white font-bold text-lg">Get Instant Quote</h3>
                <p className="text-orange-100 text-sm">Fill in details to see prices immediately</p>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
                    Pickup Location
                  </label>
                  <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-3 focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100 transition-all">
                    <MapPin className="w-4 h-4 text-orange-500 flex-shrink-0" />
                    <input
                      type="text"
                      placeholder="Enter pickup city or address"
                      className="flex-1 text-sm text-slate-700 placeholder-slate-400 outline-none bg-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
                    Delivery Location
                  </label>
                  <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-3 focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100 transition-all">
                    <MapPin className="w-4 h-4 text-blue-500 flex-shrink-0" />
                    <input
                      type="text"
                      placeholder="Enter delivery city or address"
                      className="flex-1 text-sm text-slate-700 placeholder-slate-400 outline-none bg-transparent"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
                      Vehicle Type
                    </label>
                    <div className="relative border border-slate-200 rounded-xl px-3 py-3 focus-within:border-orange-400 transition-all">
                      <select className="w-full text-sm text-slate-700 outline-none bg-transparent appearance-none cursor-pointer">
                        <option>Mini Van (1T)</option>
                        <option>Truck (5T)</option>
                        <option>Heavy (15T)</option>
                        <option>Container</option>
                        <option>Reefer</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
                      Date
                    </label>
                    <div className="border border-slate-200 rounded-xl px-3 py-3 focus-within:border-orange-400 transition-all">
                      <input
                        type="date"
                        className="w-full text-sm text-slate-700 outline-none bg-transparent"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setActiveTab('book')}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-4 rounded-xl font-bold text-base transition-all shadow-lg shadow-orange-200 hover:shadow-xl hover:-translate-y-0.5"
                >
                  Get Free Quote →
                </button>

                {/* Trust badges */}
                <div className="flex items-center justify-center gap-4 pt-1">
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Shield className="w-3.5 h-3.5 text-green-500" />
                    Insured
                  </div>
                  <div className="w-px h-3 bg-slate-200" />
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-blue-500" />
                    2-min booking
                  </div>
                  <div className="w-px h-3 bg-slate-200" />
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Star className="w-3.5 h-3.5 text-yellow-500" />
                    4.9 rating
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 text-center">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-black text-white">{stat.value}</div>
              <div className="text-slate-400 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
