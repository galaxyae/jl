import { Search, Lock, BarChart3, Truck, Clock, Plane, Globe } from 'lucide-react';

interface HomePageProps {
  onNavigateToTracking: () => void;
  onNavigateToAdmin: () => void;
  onNavigateToSetup?: () => void;
}

export function HomePage({ onNavigateToTracking, onNavigateToAdmin, onNavigateToSetup }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-gradient-to-r from-brand-slate-700 to-brand-teal-800 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex items-center gap-4">
          <img
            src="/project_20260327_0821476-01.png"
            alt="Jetline Cargo Logo"
            className="w-16 h-16 object-contain"
          />
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Jetline Cargo</h1>
            <p className="text-brand-cyan-100 text-sm mt-1">Swift. Secure. Reliable.</p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">Global Shipping Solutions</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Track your packages in real-time, manage shipments effortlessly, and deliver excellence across the globe.
          </p>
        </div>

        <div className="mb-16 grid md:grid-cols-2 gap-6">
          <div className="relative rounded-xl overflow-hidden shadow-lg group">
            <img
              src="https://images.pexels.com/photos/259363/pexels-photo-259363.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt="Jetline Cargo air freight operations with cargo plane on tarmac"
              className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end">
              <div className="p-6 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <Plane className="w-5 h-5" />
                  <h3 className="text-2xl font-bold">Air Freight Excellence</h3>
                </div>
                <p className="text-gray-200">Swift international cargo delivery across Kenya, Uganda, and beyond</p>
              </div>
            </div>
          </div>

          <div className="relative rounded-xl overflow-hidden shadow-lg group">
            <img
              src="https://images.pexels.com/photos/4391470/pexels-photo-4391470.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt="Modern warehouse and logistics facility for cargo management"
              className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end">
              <div className="p-6 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <Globe className="w-5 h-5" />
                  <h3 className="text-2xl font-bold">Global Logistics Network</h3>
                </div>
                <p className="text-gray-200">State-of-the-art facilities ensuring secure cargo handling</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <button
            onClick={onNavigateToTracking}
            className="group relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-all overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative p-8 text-left">
              <div className="inline-block p-3 bg-brand-cyan-100 rounded-lg mb-4 group-hover:bg-brand-cyan-200 transition">
                <Search className="w-8 h-8 text-brand-slate-700" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Track Your Package</h3>
              <p className="text-gray-600 mb-6">
                Get real-time updates on your shipment with detailed tracking information and location history.
              </p>
              <div className="flex items-center gap-2 text-brand-slate-700 font-semibold group-hover:gap-3 transition-all">
                Enter Tracking Portal
                <span>→</span>
              </div>
            </div>
          </button>

          <button
            onClick={onNavigateToAdmin}
            className="group relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-all overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative p-8 text-left">
              <div className="inline-block p-3 bg-brand-teal-100 rounded-lg mb-4 group-hover:bg-brand-teal-200 transition">
                <Lock className="w-8 h-8 text-brand-slate-700" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Staff Portal</h3>
              <p className="text-gray-600 mb-6">
                Manage shipments, create tracking records, and oversee your logistics operations.
              </p>
              <div className="flex items-center gap-2 text-brand-slate-700 font-semibold group-hover:gap-3 transition-all">
                Access Staff Panel
                <span>→</span>
              </div>
            </div>
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="p-3 bg-brand-cyan-100 rounded-lg w-fit mb-4">
              <Truck className="w-6 h-6 text-brand-teal-700" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Real-Time Tracking</h4>
            <p className="text-gray-600">
              Monitor your packages every step of the way with live location updates.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="p-3 bg-brand-teal-100 rounded-lg w-fit mb-4">
              <Clock className="w-6 h-6 text-brand-slate-700" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Delivery Estimates</h4>
            <p className="text-gray-600">
              Get accurate delivery time predictions and stay informed every moment.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="p-3 bg-brand-slate-100 rounded-lg w-fit mb-4">
              <BarChart3 className="w-6 h-6 text-brand-teal-700" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Analytics</h4>
            <p className="text-gray-600">
              Manage and analyze your entire shipping portfolio in one platform.
            </p>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="mb-2">© 2024 Jetline Cargo. All rights reserved.</p>
            <p className="text-sm text-gray-500">
              Delivering excellence across the globe
            </p>
            {onNavigateToSetup && (
              <button
                onClick={onNavigateToSetup}
                className="text-xs text-brand-slate-700 hover:text-brand-slate-800 mt-4 underline"
              >
                Admin Setup
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
