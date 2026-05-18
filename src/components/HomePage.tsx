import type { Page } from '../types';

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-500 rounded-full blur-[150px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 text-sm font-medium mb-8">
              <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
              Solving Cargo Logistics
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight">
              Booking Cargo Vehicles{' '}
              <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                Shouldn't Be Hard
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              We connect cargo bookers with verified drivers through a transparent, real-time platform. 
              Fair pricing. Live tracking. Zero hassle.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => onNavigate('book')}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-2xl shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.02] transition-all text-lg cursor-pointer"
              >
                📦 Book a Vehicle
              </button>
              <button
                onClick={() => onNavigate('drive')}
                className="w-full sm:w-auto px-8 py-4 bg-white/10 text-white font-semibold rounded-2xl border border-white/20 hover:bg-white/20 hover:scale-[1.02] transition-all text-lg cursor-pointer"
              >
                🚛 Start Driving
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-red-500 font-semibold text-sm uppercase tracking-wider">The Problem</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
              Why is cargo booking so difficult?
            </h2>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
              Passenger transport apps solved ride-hailing. But cargo? Still stuck in the past.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: '🚛',
                title: 'Vehicle Variety',
                desc: 'Unlike cars, cargo needs specific vehicle types — trucks, tempos, trailers, containers — each suited for different loads.',
                color: 'from-red-500 to-rose-600',
                bg: 'bg-red-50',
              },
              {
                icon: '⚖️',
                title: 'Weight & Dimensions',
                desc: 'Every shipment has unique weight and size constraints. Matching the right vehicle to the right load is complex.',
                color: 'from-blue-500 to-indigo-600',
                bg: 'bg-blue-50',
              },
              {
                icon: '💰',
                title: 'Pricing Opacity',
                desc: 'No standard rates. Heavy negotiation. Hidden charges. Bookers never know if they\'re paying a fair price.',
                color: 'from-amber-500 to-orange-600',
                bg: 'bg-amber-50',
              },
              {
                icon: '🤝',
                title: 'Trust & Safety',
                desc: 'Unverified drivers, no insurance, no accountability. Valuable cargo is entrusted to strangers.',
                color: 'from-purple-500 to-violet-600',
                bg: 'bg-purple-50',
              },
              {
                icon: '📡',
                title: 'No Real-Time Tracking',
                desc: 'Once goods leave, bookers are blind. No visibility into where their shipment is or when it arrives.',
                color: 'from-emerald-500 to-green-600',
                bg: 'bg-emerald-50',
              },
              {
                icon: '📋',
                title: 'Documentation Nightmare',
                desc: 'E-way bills, GST compliance, waybills, delivery receipts — piles of paperwork for every shipment.',
                color: 'from-cyan-500 to-teal-600',
                bg: 'bg-cyan-50',
              },
            ].map((problem, i) => (
              <div
                key={i}
                className={`${problem.bg} rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all hover:-translate-y-1`}
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br ${problem.color} rounded-xl text-2xl shadow-lg mb-4`}>
                  {problem.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{problem.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{problem.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">The Solution</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
              CargoConnect: End-to-end solution
            </h2>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
              One platform that solves every problem for both bookers and drivers.
            </p>
          </div>

          {/* Two columns: Booker & Driver */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* For Bookers */}
            <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-lg shadow-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-blue-200">
                  📦
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">For Bookers</h3>
                  <p className="text-sm text-gray-500">Ship anything, anywhere</p>
                </div>
              </div>
              <ul className="space-y-4">
                {[
                  { icon: '✅', text: 'Smart vehicle matching based on load type, weight & dimensions' },
                  { icon: '✅', text: 'Transparent upfront pricing — no negotiations, no surprises' },
                  { icon: '✅', text: 'Verified & rated drivers with insurance coverage' },
                  { icon: '✅', text: 'Real-time GPS tracking of your shipment' },
                  { icon: '✅', text: 'Digital documentation — auto-generated waybills & receipts' },
                  { icon: '✅', text: 'Multi-stop routing and scheduled bookings' },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-lg mt-0.5">{item.icon}</span>
                    <span className="text-gray-700 text-sm leading-relaxed">{item.text}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => onNavigate('book')}
                className="mt-6 w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all cursor-pointer"
              >
                Book Now →
              </button>
            </div>

            {/* For Drivers */}
            <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-lg shadow-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-green-200">
                  🚛
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">For Drivers</h3>
                  <p className="text-sm text-gray-500">Find loads, earn more</p>
                </div>
              </div>
              <ul className="space-y-4">
                {[
                  { icon: '✅', text: 'Nearby load matching — minimize empty return trips' },
                  { icon: '✅', text: 'Guaranteed fair payment with instant settlement' },
                  { icon: '✅', text: 'In-app navigation to pickup & delivery points' },
                  { icon: '✅', text: 'Digital proof of delivery with photo capture' },
                  { icon: '✅', text: 'Weekly earnings dashboard & performance insights' },
                  { icon: '✅', text: '24/7 support and roadside assistance' },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-lg mt-0.5">{item.icon}</span>
                    <span className="text-gray-700 text-sm leading-relaxed">{item.text}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => onNavigate('drive')}
                className="mt-6 w-full py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all cursor-pointer"
              >
                Start Earning →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-amber-500 font-semibold text-sm uppercase tracking-wider">How It Works</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
              Three simple steps
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Post Your Load',
                desc: 'Enter pickup & drop locations, load type, weight, and preferred vehicle. Get instant pricing.',
                icon: '📝',
                gradient: 'from-amber-400 to-orange-500',
              },
              {
                step: '02',
                title: 'Get Matched',
                desc: 'Our algorithm matches you with the best verified driver nearby. Confirm in one tap.',
                icon: '🎯',
                gradient: 'from-blue-400 to-indigo-500',
              },
              {
                step: '03',
                title: 'Track & Deliver',
                desc: 'Watch your cargo move in real-time. Get notified on pickup, transit milestones, and delivery.',
                icon: '📍',
                gradient: 'from-emerald-400 to-green-500',
              },
            ].map((item, i) => (
              <div key={i} className="relative text-center group">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br rounded-3xl text-4xl shadow-xl mb-6 group-hover:scale-110 transition-transform" style={{ backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }}>
                  <span className="text-4xl">{item.icon}</span>
                </div>
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-2 px-3 py-1 bg-gradient-to-r text-white text-xs font-bold rounded-full" style={{ backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))` }}>
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '10K+', label: 'Verified Drivers' },
              { value: '50K+', label: 'Shipments Delivered' },
              { value: '98.5%', label: 'On-Time Delivery' },
              { value: '200+', label: 'Cities Covered' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm text-gray-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Ready to transform your cargo logistics?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join thousands of businesses and drivers already using CargoConnect.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('book')}
              className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-2xl shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.02] transition-all cursor-pointer"
            >
              📦 Book Your First Shipment
            </button>
            <button
              onClick={() => onNavigate('drive')}
              className="px-8 py-4 bg-white text-gray-900 font-semibold rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer"
            >
              🚛 Register as Driver
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-gray-900 text-gray-500 text-sm">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>© 2024 CargoConnect. Making cargo logistics simple, transparent, and reliable.</p>
        </div>
      </footer>
    </div>
  );
}
