import { Truck, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                <Truck className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold">Cargo</span>
                <span className="text-xl font-bold text-orange-500">Link</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              India's smartest cargo vehicle booking platform. Book in 2 minutes, track in real-time, deliver with confidence.
            </p>
            <div className="space-y-2">
              <a href="mailto:support@cargolink.in" className="flex items-center gap-2 text-slate-400 hover:text-white text-sm transition-colors">
                <Mail className="w-4 h-4 text-orange-500" /> support@cargolink.in
              </a>
              <a href="tel:+918000123456" className="flex items-center gap-2 text-slate-400 hover:text-white text-sm transition-colors">
                <Phone className="w-4 h-4 text-orange-500" /> +91 8000 123 456
              </a>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <MapPin className="w-4 h-4 text-orange-500 flex-shrink-0" /> Mumbai, Maharashtra, India
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', tab: 'home' },
                { label: 'View Vehicles', tab: 'vehicles' },
                { label: 'Book Now', tab: 'book' },
                { label: 'Track Shipment', tab: 'track' },
                { label: 'My Bookings', tab: 'my-bookings' },
              ].map(item => (
                <li key={item.tab}>
                  <button
                    onClick={() => setActiveTab(item.tab)}
                    className="text-slate-400 hover:text-orange-400 text-sm transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Vehicles */}
          <div>
            <h4 className="font-bold text-white mb-4">Our Fleet</h4>
            <ul className="space-y-2.5">
              {[
                '🚐 Mini Cargo Van (1T)',
                '🚛 Standard Truck (5T)',
                '🚚 Heavy Duty (15T)',
                '🚜 Flatbed Trailer (25T)',
                '📦 20ft Container (20T)',
                '❄️ Refrigerated Truck',
              ].map(v => (
                <li key={v}>
                  <span className="text-slate-400 text-sm">{v}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Why CargoLink */}
          <div>
            <h4 className="font-bold text-white mb-4">Why CargoLink</h4>
            <ul className="space-y-2.5">
              {[
                '⚡ Book in 2 minutes',
                '📍 Live GPS Tracking',
                '🛡️ Cargo Insurance',
                '✅ Verified Drivers',
                '💰 Zero Hidden Charges',
                '📞 24/7 Support',
                '📄 Auto E-Invoicing',
                '🔄 Smart Waitlist',
              ].map(item => (
                <li key={item}>
                  <span className="text-slate-400 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* App Download Banner */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <p className="font-bold text-white">Download CargoLink App</p>
              <p className="text-slate-400 text-sm">Manage bookings on the go — iOS & Android</p>
            </div>
            <div className="flex gap-3">
              <div className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2.5 rounded-xl cursor-pointer transition-colors">
                <span className="text-xl">🍎</span>
                <div>
                  <p className="text-xs text-slate-400">Download on</p>
                  <p className="text-sm font-semibold text-white">App Store</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2.5 rounded-xl cursor-pointer transition-colors">
                <span className="text-xl">🤖</span>
                <div>
                  <p className="text-xs text-slate-400">Get it on</p>
                  <p className="text-sm font-semibold text-white">Google Play</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-sm">© 2025 CargoLink Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
