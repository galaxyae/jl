import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'contact', label: 'Contact' },
    { id: 'tracking', label: 'Tracking' },
    { id: 'login', label: 'Login' },
  ];

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-3 hover:opacity-80 transition"
          >
            <img
              src="/project_20260327_0821476-01.png"
              alt="Jetline Cargo Logo"
              className="w-14 h-14 object-contain"
            />
            <div className="text-left">
              <h1 className="text-2xl font-bold text-gray-900">Jetline Cargo</h1>
              <p className="text-xs text-gray-600">Swift. Secure. Reliable.</p>
            </div>
          </button>

          <div className="hidden md:flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`px-4 sm:px-6 py-2 rounded-lg font-semibold transition-colors ${
                  currentPage === item.id
                    ? 'bg-brand-slate-700 text-white hover:bg-brand-slate-800'
                    : 'text-gray-700 hover:bg-brand-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-brand-slate-50 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`px-4 py-3 rounded-lg font-semibold transition-colors text-left ${
                    currentPage === item.id
                      ? 'bg-brand-slate-700 text-white hover:bg-brand-slate-800'
                      : 'text-gray-700 hover:bg-brand-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
