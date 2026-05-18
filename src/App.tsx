import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProblemSolution from './components/ProblemSolution';
import PopularRoutes from './components/PopularRoutes';
import VehiclesPage from './components/VehiclesPage';
import BookingPage from './components/BookingPage';
import TrackingPage from './components/TrackingPage';
import MyBookingsPage from './components/MyBookingsPage';
import Footer from './components/Footer';
import { Vehicle, Booking } from './data/types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);

  const handleBookingComplete = (booking: Booking) => {
    setBookings(prev => [booking, ...prev]);
  };

  const handleSetActiveTab = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen font-['Inter',_sans-serif]">
      <Navbar activeTab={activeTab} setActiveTab={handleSetActiveTab} />

      {/* Home Page */}
      {activeTab === 'home' && (
        <>
          <HeroSection setActiveTab={handleSetActiveTab} />
          <ProblemSolution setActiveTab={handleSetActiveTab} />
          <PopularRoutes setActiveTab={handleSetActiveTab} />
          {/* Testimonials Section */}
          <TestimonialsSection />
          <Footer setActiveTab={handleSetActiveTab} />
        </>
      )}

      {/* Vehicles Page */}
      {activeTab === 'vehicles' && (
        <>
          <VehiclesPage setActiveTab={handleSetActiveTab} setSelectedVehicle={setSelectedVehicle} />
          <Footer setActiveTab={handleSetActiveTab} />
        </>
      )}

      {/* Booking Page */}
      {activeTab === 'book' && (
        <>
          <BookingPage
            selectedVehicle={selectedVehicle}
            setSelectedVehicle={setSelectedVehicle}
            onBookingComplete={handleBookingComplete}
            setActiveTab={handleSetActiveTab}
          />
          <Footer setActiveTab={handleSetActiveTab} />
        </>
      )}

      {/* Tracking Page */}
      {activeTab === 'track' && (
        <>
          <TrackingPage bookings={bookings} />
          <Footer setActiveTab={handleSetActiveTab} />
        </>
      )}

      {/* My Bookings */}
      {activeTab === 'my-bookings' && (
        <>
          <MyBookingsPage bookings={bookings} setActiveTab={handleSetActiveTab} />
          <Footer setActiveTab={handleSetActiveTab} />
        </>
      )}
    </div>
  );
}

const testimonials = [
  {
    name: 'Arjun Mehta',
    role: 'Operations Manager, QuickMart',
    avatar: 'AM',
    color: 'bg-blue-500',
    rating: 5,
    text: 'CargoLink completely transformed our supply chain. What used to take 3 hours of phone calls now takes 90 seconds. The real-time tracking is a game-changer for our operations team.'
  },
  {
    name: 'Priya Desai',
    role: 'Founder, FreshFarm Exports',
    avatar: 'PD',
    color: 'bg-purple-500',
    rating: 5,
    text: "The refrigerated truck booking feature is incredible. Our perishables arrive on time, every time. The temperature logs give us full compliance documentation automatically."
  },
  {
    name: 'Mohammed Rafi',
    role: 'Logistics Head, BuildRight Infra',
    avatar: 'MR',
    color: 'bg-green-500',
    rating: 5,
    text: "Transparent pricing was the biggest win for us. No more surprise charges at delivery. The heavy-duty trucks are well-maintained and the drivers are highly professional."
  },
  {
    name: 'Sneha Kapoor',
    role: 'E-commerce Seller, CraftHub',
    avatar: 'SK',
    color: 'bg-pink-500',
    rating: 5,
    text: 'As a small business owner, I needed affordable and reliable shipping. CargoLink gave me access to the same quality fleet that big companies use. My customers love the tracking feature!'
  },
];

function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-yellow-50 text-yellow-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Customer Stories
          </span>
          <h2 className="text-4xl font-black text-slate-900 mb-4">
            Trusted by <span className="text-orange-500">85,000+</span> Businesses
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Real businesses, real results. Here's what our customers say.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-slate-50 border border-slate-100 rounded-2xl p-6 hover:shadow-lg hover:border-orange-100 transition-all duration-300">
              <div className="flex items-center gap-1 mb-4">
                {[1,2,3,4,5].map(s => (
                  <span key={s} className="text-yellow-400 text-sm">★</span>
                ))}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 ${t.color} rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* How it Works */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-slate-900 mb-4">
              How It <span className="text-orange-500">Works</span>
            </h2>
            <p className="text-slate-500 text-lg">From booking to delivery in 4 simple steps</p>
          </div>

          <div className="relative">
            {/* Connector Line */}
            <div className="hidden lg:block absolute top-10 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-orange-200 via-orange-400 to-orange-200 z-0" />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {[
                { step: '01', icon: '📝', title: 'Fill Details', desc: 'Enter pickup, delivery location, date, and cargo type in under 60 seconds.' },
                { step: '02', icon: '🚛', title: 'Choose Vehicle', desc: 'Pick from our fleet of 12,000+ verified vehicles with instant pricing.' },
                { step: '03', icon: '✅', title: 'Confirm & Pay', desc: 'Secure payment via UPI, cards, or COD. Get instant booking confirmation.' },
                { step: '04', icon: '📍', title: 'Track & Deliver', desc: 'Live GPS tracking from pickup to delivery. Get notified at every step.' },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="relative inline-block mb-4">
                    <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center text-4xl shadow-xl shadow-orange-200 mx-auto">
                      {item.icon}
                    </div>
                    <div className="absolute -top-2 -right-2 w-7 h-7 bg-slate-900 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-black">{item.step}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
