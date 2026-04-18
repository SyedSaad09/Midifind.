import { Cross, Activity } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white/5 backdrop-blur-2xl border-b border-white/10 text-white py-4 px-4 md:px-6 shadow-[0_4px_30px_rgba(0,0,0,0.3)] relative z-30">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Cross className="w-6 h-6 md:w-8 md:h-8" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">MediFind</h1>
            <p className="text-xs md:text-sm text-slate-400 font-medium">Hospital Bed Tracker</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/30 rounded-full px-3 md:px-4 py-1.5 md:py-2">
          <div className="relative">
            <Activity className="w-4 h-4 md:w-5 md:h-5 text-emerald-400" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
          </div>
          <span className="text-xs md:text-sm font-semibold text-emerald-400">LIVE - Pan-India Tracking</span>
        </div>
      </div>
    </header>
  );
}
