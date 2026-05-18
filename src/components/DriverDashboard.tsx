import { useState } from 'react';
import type { AvailableLoad } from '../types';

const MOCK_LOADS: AvailableLoad[] = [
  { id: 'L001', pickup: 'Mumbai Central Warehouse', dropoff: 'Pune MIDC', loadType: 'Electronics', weight: '2 tons', price: 2800, distance: 150, postedAt: '5 min ago' },
  { id: 'L002', pickup: 'Delhi NCR Logistics Hub', dropoff: 'Jaipur Transport Nagar', loadType: 'Textiles', weight: '5 tons', price: 5500, distance: 270, postedAt: '12 min ago' },
  { id: 'L003', pickup: 'Bangalore Industrial Area', dropoff: 'Chennai Port', loadType: 'Machinery', weight: '8 tons', price: 7200, distance: 350, postedAt: '18 min ago' },
  { id: 'L004', pickup: 'Hyderabad Distribution Center', dropoff: 'Lucknow Freight Terminal', loadType: 'Food & Perishables', weight: '3 tons', price: 8400, distance: 840, postedAt: '25 min ago' },
  { id: 'L005', pickup: 'Ahmedabad Textile Market', dropoff: 'Mumbai Central Warehouse', loadType: 'Textiles', weight: '4 tons', price: 3600, distance: 530, postedAt: '30 min ago' },
  { id: 'L006', pickup: 'Kolkata Dockyard', dropoff: 'Delhi NCR Logistics Hub', loadType: 'Construction Material', weight: '12 tons', price: 12000, distance: 1460, postedAt: '45 min ago' },
];

const LOAD_ICONS: Record<string, string> = {
  'Electronics': '💻',
  'Textiles': '👕',
  'Machinery': '⚙️',
  'Food & Perishables': '🍎',
  'Construction Material': '🧱',
  'General Goods': '📦',
  'Furniture': '🪑',
};

export default function DriverDashboard() {
  const [acceptedLoads, setAcceptedLoads] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'available' | 'active' | 'earnings'>('available');
  const [showProfile, setShowProfile] = useState(false);

  const handleAccept = (loadId: string) => {
    setAcceptedLoads(prev => [...prev, loadId]);
  };

  const weeklyEarnings = [
    { day: 'Mon', amount: 4200 },
    { day: 'Tue', amount: 3800 },
    { day: 'Wed', amount: 5600 },
    { day: 'Thu', amount: 2900 },
    { day: 'Fri', amount: 6100 },
    { day: 'Sat', amount: 4800 },
    { day: 'Sun', amount: 1200 },
  ];

  const maxEarning = Math.max(...weeklyEarnings.map(e => e.amount));

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Driver Profile Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-green-600 rounded-3xl p-6 sm:p-8 text-white mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/3" />
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl backdrop-blur-sm">
                🚛
              </div>
              <div>
                <h1 className="text-2xl font-bold">Welcome, Rajesh!</h1>
                <div className="flex items-center gap-3 mt-1">
                  <span className="flex items-center gap-1 text-sm text-emerald-100">
                    ⭐ 4.8 Rating
                  </span>
                  <span className="text-emerald-200">•</span>
                  <span className="text-sm text-emerald-100">1,247 Trips</span>
                  <span className="text-emerald-200">•</span>
                  <span className="bg-emerald-400/30 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                    ✓ Verified
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="px-4 py-2 bg-white/20 rounded-xl text-sm font-medium hover:bg-white/30 transition-all cursor-pointer backdrop-blur-sm"
            >
              {showProfile ? 'Hide Profile' : 'My Profile'}
            </button>
          </div>

          {/* Quick Stats */}
          <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
            {[
              { label: 'Today\'s Earnings', value: '₹4,200', icon: '💰' },
              { label: 'This Week', value: '₹28,600', icon: '📊' },
              { label: 'Active Trips', value: String(acceptedLoads.length), icon: '🚛' },
              { label: 'Acceptance Rate', value: '94%', icon: '✅' },
            ].map((stat, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                <p className="text-emerald-100 text-xs">{stat.icon} {stat.label}</p>
                <p className="text-xl font-bold mt-1">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Profile Panel (collapsible) */}
        {showProfile && (
          <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Driver Profile</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                {[
                  { label: 'Vehicle', value: 'Tata Ace - Medium Truck' },
                  { label: 'Vehicle No.', value: 'MH 02 AB 1234' },
                  { label: 'License', value: 'Valid till 2026' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-500">{item.label}</span>
                    <span className="text-sm font-semibold text-gray-900">{item.value}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Insurance', value: '✅ Active', color: 'text-green-600' },
                  { label: 'Verification', value: '✅ KYC Complete', color: 'text-green-600' },
                  { label: 'Bank Account', value: '✅ Linked (HDFC ****4521)', color: 'text-green-600' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-500">{item.label}</span>
                    <span className={`text-sm font-semibold ${item.color}`}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {[
            { id: 'available' as const, label: '📦 Available Loads', count: MOCK_LOADS.length },
            { id: 'active' as const, label: '🚛 My Trips', count: acceptedLoads.length },
            { id: 'earnings' as const, label: '💰 Earnings' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-emerald-100 text-emerald-700 shadow-sm'
                  : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              {tab.label}
              {tab.count !== undefined && (
                <span className={`ml-1.5 px-1.5 py-0.5 rounded-full text-xs ${
                  activeTab === tab.id ? 'bg-emerald-200' : 'bg-gray-200'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Available Loads */}
        {activeTab === 'available' && (
          <div className="space-y-4">
            {MOCK_LOADS.filter(l => !acceptedLoads.includes(l.id)).map((load) => (
              <div key={load.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl">{LOAD_ICONS[load.loadType] || '📦'}</span>
                      <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-1 rounded-lg">
                        {load.loadType}
                      </span>
                      <span className="text-xs text-gray-400">• {load.weight}</span>
                      <span className="text-xs text-gray-400">• {load.postedAt}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div>
                        <p className="text-gray-400 text-xs">Pickup</p>
                        <p className="font-medium text-gray-700">{load.pickup.split(' ').slice(0, 2).join(' ')}</p>
                      </div>
                      <div className="text-gray-300">→</div>
                      <div>
                        <p className="text-gray-400 text-xs">Drop-off</p>
                        <p className="font-medium text-gray-700">{load.dropoff.split(' ').slice(0, 2).join(' ')}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-2xl font-extrabold text-emerald-600">₹{load.price.toLocaleString()}</p>
                      <p className="text-xs text-gray-400">{load.distance} km</p>
                    </div>
                    <button
                      onClick={() => handleAccept(load.id)}
                      className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold rounded-xl shadow-lg shadow-emerald-200 hover:shadow-emerald-300 hover:scale-105 transition-all cursor-pointer"
                    >
                      Accept
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {MOCK_LOADS.filter(l => !acceptedLoads.includes(l.id)).length === 0 && (
              <div className="bg-white rounded-2xl p-12 text-center">
                <span className="text-4xl mb-4 block">🎉</span>
                <h3 className="text-lg font-bold text-gray-900 mb-2">All loads accepted!</h3>
                <p className="text-gray-500">Check your active trips to manage deliveries.</p>
              </div>
            )}
          </div>
        )}

        {/* Active Trips */}
        {activeTab === 'active' && (
          <div className="space-y-4">
            {acceptedLoads.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center">
                <span className="text-4xl mb-4 block">🚛</span>
                <h3 className="text-lg font-bold text-gray-900 mb-2">No active trips</h3>
                <p className="text-gray-500">Accept available loads to start earning!</p>
              </div>
            ) : (
              MOCK_LOADS.filter(l => acceptedLoads.includes(l.id)).map((load, idx) => {
                const statuses = ['Heading to pickup', 'Loading cargo', 'In transit', 'Approaching drop-off'];
                const status = statuses[idx % statuses.length];
                const progress = ((idx % 4) + 1) * 25;
                return (
                  <div key={load.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                      <span className="text-sm font-semibold text-emerald-600">{status}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm mb-3">
                      <div>
                        <p className="text-xs text-gray-400">From</p>
                        <p className="font-medium text-gray-700">{load.pickup.split(' ').slice(0, 2).join(' ')}</p>
                      </div>
                      <div className="text-gray-300">→</div>
                      <div>
                        <p className="text-xs text-gray-400">To</p>
                        <p className="font-medium text-gray-700">{load.dropoff.split(' ').slice(0, 2).join(' ')}</p>
                      </div>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
                      <div
                        className="bg-gradient-to-r from-emerald-400 to-green-500 h-2 rounded-full transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span>₹{load.price.toLocaleString()}</span>
                      <span>{progress}% complete</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Earnings */}
        {activeTab === 'earnings' && (
          <div>
            {/* Weekly Chart */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6">This Week's Earnings</h3>
              <div className="flex items-end justify-between gap-2 h-48">
                {weeklyEarnings.map((day, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <span className="text-xs font-semibold text-gray-700">₹{(day.amount / 1000).toFixed(1)}k</span>
                    <div
                      className="w-full bg-gradient-to-t from-emerald-500 to-green-400 rounded-t-lg transition-all hover:from-emerald-400 hover:to-green-300"
                      style={{ height: `${(day.amount / maxEarning) * 100}%` }}
                    />
                    <span className="text-xs text-gray-400 font-medium">{day.day}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-sm text-gray-500">Weekly Total</span>
                <span className="text-2xl font-extrabold text-emerald-600">
                  ₹{weeklyEarnings.reduce((s, d) => s + d.amount, 0).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Earnings Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'Today', amount: '₹4,200', trips: 3, color: 'from-emerald-500 to-green-600' },
                { label: 'This Week', amount: '₹28,600', trips: 18, color: 'from-blue-500 to-indigo-600' },
                { label: 'This Month', amount: '₹1,12,400', trips: 72, color: 'from-amber-500 to-orange-600' },
              ].map((period, i) => (
                <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                  <p className="text-sm text-gray-500 mb-1">{period.label}</p>
                  <p className="text-2xl font-extrabold text-gray-900">{period.amount}</p>
                  <p className="text-xs text-gray-400 mt-1">{period.trips} trips completed</p>
                  <div className={`mt-3 h-1 bg-gradient-to-r ${period.color} rounded-full`} />
                </div>
              ))}
            </div>

            {/* Payment History */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mt-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Payments</h3>
              <div className="space-y-3">
                {[
                  { id: 'CC-A7F2K1', from: 'Mumbai', to: 'Pune', amount: '₹2,800', status: 'Completed', date: 'Today' },
                  { id: 'CC-B3D9M4', from: 'Delhi', to: 'Jaipur', amount: '₹5,500', status: 'Completed', date: 'Yesterday' },
                  { id: 'CC-C1H8N7', from: 'Bangalore', to: 'Chennai', amount: '₹7,200', status: 'Processing', date: '2 days ago' },
                ].map((payment, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-gray-50">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{payment.from} → {payment.to}</p>
                      <p className="text-xs text-gray-400">{payment.id} • {payment.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-gray-900">{payment.amount}</p>
                      <p className={`text-xs font-medium ${payment.status === 'Completed' ? 'text-green-600' : 'text-amber-600'}`}>
                        {payment.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
