import { X, Check } from 'lucide-react';
import { whyChooseUs } from '../data/vehicles';

interface ProblemSolutionProps {
  setActiveTab: (tab: string) => void;
}

const problems = [
  { text: 'Spent hours calling transporters for a single quote' },
  { text: "No idea where your cargo is once it's picked up" },
  { text: 'Hidden charges appear at delivery time' },
  { text: 'Unverified drivers with no safety records' },
  { text: 'Manual paperwork and pen-and-paper invoices' },
  { text: 'Last-minute cancellations with no alternatives' },
];

const solutions = [
  { text: 'Instant quotes from 12,000+ verified vehicles' },
  { text: 'Live GPS tracking with real-time ETA updates' },
  { text: 'Complete price breakdown before confirmation' },
  { text: 'All drivers background-checked and certified' },
  { text: 'Auto-generated e-invoices and digital receipts' },
  { text: 'Smart waitlist with instant replacements 24/7' },
];

export default function ProblemSolution({ setActiveTab }: ProblemSolutionProps) {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-red-50 text-red-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Why Cargo Booking Was Broken
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">
            The Old Way vs. <span className="text-orange-500">CargoLink</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Booking a cargo vehicle used to be a nightmare. We fixed every single problem.
          </p>
        </div>

        {/* Problem vs Solution */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {/* Problems */}
          <div className="bg-red-50 border border-red-100 rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                <X className="w-5 h-5 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-red-800">The Old Way (Traditional)</h3>
            </div>
            <div className="space-y-4">
              {problems.map((p, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-red-200 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5 text-red-600" />
                  </div>
                  <p className="text-red-700 text-sm font-medium">{p.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-red-100 rounded-2xl text-center">
              <p className="text-red-800 font-bold text-2xl">3-4 Hours</p>
              <p className="text-red-600 text-sm">Average booking time</p>
            </div>
          </div>

          {/* Solutions */}
          <div className="bg-green-50 border border-green-100 rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <Check className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-green-800">The CargoLink Way</h3>
            </div>
            <div className="space-y-4">
              {solutions.map((s, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-200 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-green-600" />
                  </div>
                  <p className="text-green-700 text-sm font-medium">{s.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-green-100 rounded-2xl text-center">
              <p className="text-green-800 font-bold text-2xl">Under 2 Minutes</p>
              <p className="text-green-600 text-sm">With CargoLink</p>
            </div>
          </div>
        </div>

        {/* Why Choose Us Grid */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-slate-900 mb-4">
            Everything You Need, <span className="text-orange-500">Nothing You Don't</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            CargoLink was built from the ground up to solve every pain point in freight booking.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((item, i) => (
            <div
              key={i}
              className="group bg-white border border-slate-100 hover:border-orange-200 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:shadow-orange-50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center text-2xl mb-4 shadow-lg`}>
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-10 text-center">
          <h3 className="text-3xl font-black text-white mb-3">
            Ready to Ship Smarter? 🚛
          </h3>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">
            Join 85,000+ businesses already using CargoLink. Your first booking is just 2 minutes away.
          </p>
          <button
            onClick={() => setActiveTab('book')}
            className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-10 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-orange-500/30 hover:-translate-y-1"
          >
            Start Booking Now →
          </button>
        </div>
      </div>
    </section>
  );
}
