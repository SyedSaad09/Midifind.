import { Search, AlertTriangle, Building2 } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Navigation() {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <nav className="bg-white/5 backdrop-blur-2xl border-b border-white/10 sticky top-0 z-20 shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex gap-2 md:gap-4 overflow-x-auto py-2">
          <Link
            to="/"
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm md:text-base transition-all whitespace-nowrap ${
              currentPath === '/' || currentPath === '/find'
                ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <Search className="w-4 h-4 md:w-5 md:h-5" />
            Find Beds
          </Link>
          <Link
            to="/emergency"
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm md:text-base transition-all whitespace-nowrap ${
              currentPath === '/emergency'
                ? 'bg-red-500/20 text-red-300 border border-red-500/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <AlertTriangle className="w-4 h-4 md:w-5 md:h-5" />
            Emergency
          </Link>
          <Link
            to="/portal"
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm md:text-base transition-all whitespace-nowrap ${
              currentPath === '/portal'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <Building2 className="w-4 h-4 md:w-5 md:h-5" />
            Hospital Portal
          </Link>
        </div>
      </div>
    </nav>
  );
}
