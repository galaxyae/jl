import { LogOut } from 'lucide-react';

interface HeaderProps {
  isAdmin?: boolean;
  onLogout?: () => void;
}

export function Header({ isAdmin = false, onLogout }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-brand-slate-700 to-brand-teal-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img
            src="/project_20260327_0821476-01.png"
            alt="Jetline Cargo Logo"
            className="w-12 h-12 object-contain"
          />
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Jetline Cargo</h1>
            <p className="text-brand-cyan-100 text-sm mt-1">
              {isAdmin ? 'Staff Portal' : 'Swift. Secure. Reliable.'}
            </p>
          </div>
        </div>

        {isAdmin && onLogout && (
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition font-medium"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        )}
      </div>
    </header>
  );
}
