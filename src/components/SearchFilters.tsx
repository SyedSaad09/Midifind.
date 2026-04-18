import { Search, MapPin, Filter } from 'lucide-react';

type SearchFiltersProps = {
  selectedBedType: string;
  onBedTypeChange: (bedType: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearch: () => void;
};

export default function SearchFilters({
  selectedBedType,
  onBedTypeChange,
  searchQuery,
  onSearchChange,
  onSearch,
}: SearchFiltersProps) {
  const bedTypes = ['All Beds', 'ICU', 'Oxygen', 'Ventilator', 'Cardiac', 'Oncology', 'General'];

  return (
    <div className="bg-white/5 backdrop-blur-2xl rounded-2xl p-4 md:p-6 border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] relative z-10 transition-all">
      <div className="flex flex-col lg:flex-row gap-3 md:gap-4">
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Bed Type Filter */}
          <div className="relative">
            <select
              value={selectedBedType}
              onChange={(e) => onBedTypeChange(e.target.value)}
              className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-2.5 md:py-3 text-white text-sm md:text-base appearance-none cursor-pointer hover:border-cyan-400/50 transition-all pr-10 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
            >
              {bedTypes.map((type) => (
                <option key={type} value={type} className="bg-slate-900 text-white">
                  {type}
                </option>
              ))}
            </select>
            <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>

          {/* Text Search */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search hospital name..."
              className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-2.5 md:py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-500/20 transition-all"
            />
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={onSearch}
            className="flex-1 lg:flex-none bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-2.5 md:py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/20 active:scale-95 whitespace-nowrap"
          >
            <Search className="w-4 h-4 md:w-5 md:h-5" />
            Search
          </button>
          <button className="flex-1 lg:flex-none bg-white/5 backdrop-blur-sm hover:bg-white/10 text-white border border-white/10 px-4 md:px-6 py-2.5 md:py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all active:scale-95 whitespace-nowrap">
            <MapPin className="w-4 h-4 md:w-5 md:h-5 text-cyan-400" />
            <span className="hidden md:inline">Near Me</span>
          </button>
        </div>
      </div>
    </div>
  );
}
