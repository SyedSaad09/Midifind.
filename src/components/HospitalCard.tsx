import { MapPin, Phone, Navigation, Clock, Bed, Users, ChevronDown, ChevronUp } from 'lucide-react';
import { HospitalWithBeds } from '../lib/supabase';
import { DOCTORS_DATA } from '../data/dummyData';
import { useState } from 'react';

type HospitalCardProps = {
  hospital: HospitalWithBeds;
  onBookNow: (hospital: HospitalWithBeds) => void;
  isEmergency?: boolean;
};

export default function HospitalCard({ hospital, onBookNow, isEmergency = false }: HospitalCardProps) {
  const [showDoctors, setShowDoctors] = useState(false);
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'AVAILABLE':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'CRITICAL':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'MODERATE':
        return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      default:
        return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
  };

  const getBedTypeColor = (bedType: string) => {
    const colors: Record<string, string> = {
      ICU: 'bg-red-500/20 text-red-300 border-red-500/30',
      Oxygen: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      Ventilator: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      Cardiac: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
      Oncology: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
      General: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    };
    return colors[bedType] || 'bg-slate-500/20 text-slate-300 border-slate-500/30';
  };

  const overallStatus = hospital.bed_availability.reduce((worst, bed) => {
    if (bed.status === 'CRITICAL') return 'CRITICAL';
    if (bed.status === 'MODERATE' && worst !== 'CRITICAL') return 'MODERATE';
    return worst;
  }, 'AVAILABLE' as string);

  const lastUpdated = new Date(hospital.bed_availability[0]?.last_updated || hospital.updated_at);
  const minutesAgo = Math.floor((Date.now() - lastUpdated.getTime()) / 60000);

  const handleNavigate = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${hospital.latitude},${hospital.longitude}`;
    window.open(url, '_blank');
  };

  return (
    <div className={`bg-white/5 backdrop-blur-2xl rounded-2xl p-4 md:p-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] relative overflow-hidden flex flex-col group transition-all duration-300 z-10 ${
      isEmergency
        ? 'border-t border-l border-red-500/50 border-b border-r border-red-900/50 shadow-[0_0_30px_-5px_rgba(239,68,68,0.3)] ring-1 ring-red-500/50'
        : 'border-t border-l border-white/20 border-b border-r border-white/5 hover:border-white/40 hover:-translate-y-1 hover:shadow-[0_8px_32px_0_rgba(34,211,238,0.15)]'
    }`}>
      {/* Aurora Light Flare effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-[40px] pointer-events-none group-hover:bg-cyan-400/20 transition-colors" />

      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 md:gap-4 mb-4 relative z-10">
        <div className="flex-1">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex flex-col">
              <h3 className="text-lg md:text-xl font-bold text-white">{hospital.name}</h3>
              <span className="text-[10px] uppercase tracking-wider font-bold text-cyan-400/80 mt-0.5">{hospital.region}</span>
            </div>
            <span className={`px-2 md:px-3 py-1 rounded-full text-xs font-bold border whitespace-nowrap ${getStatusColor(overallStatus)}`}>
              {overallStatus}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 md:gap-4 text-slate-300 font-medium text-xs md:text-sm mb-3">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>{hospital.location} - {hospital.distance_km} km</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>{hospital.phone}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4">
        {hospital.bed_availability.map((bed) => (
          <div
            key={bed.id}
            className={`border rounded-lg p-2 md:p-3 ${getBedTypeColor(bed.bed_type)}`}
          >
            <div className="flex items-center gap-1.5 mb-1">
              <Bed className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span className="text-xs font-semibold">{bed.bed_type}</span>
            </div>
            <p className="text-lg md:text-xl font-bold">{bed.available_beds}/{bed.total_beds}</p>
            <p className="text-xs opacity-75">available</p>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 text-xs md:text-sm text-slate-500 mb-4">
        <Clock className="w-3.5 h-3.5 md:w-4 md:h-4" />
        <span>Updated {minutesAgo < 1 ? 'just now' : `${minutesAgo} min ago`}</span>
      </div>

      <div className="flex gap-2 md:gap-3 mt-4">
        <button
          onClick={() => onBookNow(hospital)}
          className="flex-1 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 md:py-2.5 rounded-lg font-medium transition-colors text-sm md:text-base shadow-sm"
        >
          Book Now
        </button>
        <button
          onClick={() => setShowDoctors(!showDoctors)}
          className="bg-slate-800/80 hover:bg-slate-700 text-white border border-slate-700 px-4 py-2 md:py-2.5 rounded-lg font-medium flex items-center gap-2 transition-colors text-sm md:text-base"
        >
          <Users className="w-4 h-4" />
          View Doctors
          {showDoctors ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        <button
          onClick={handleNavigate}
          className="bg-slate-800/80 hover:bg-slate-700 text-white border border-slate-700 px-4 py-2 md:py-2.5 rounded-lg font-medium flex items-center gap-2 transition-colors text-sm md:text-base"
        >
          <Navigation className="w-4 h-4" />
          Navigate
        </button>
      </div>

      {showDoctors && (
        <div className="mt-4 bg-slate-800/50 rounded-lg p-4">
          <h4 className="text-white font-semibold mb-3">Available Doctors</h4>
          <div className="space-y-3">
            {Object.entries(DOCTORS_DATA).map(([category, doctors]) => (
              <div key={category}>
                <h5 className="text-slate-300 font-medium text-sm mb-2">{category}</h5>
                <div className="space-y-2">
                  {doctors.slice(0, 2).map((doctor) => (
                    <div key={doctor.id} className="bg-slate-700/50 rounded p-2 flex justify-between items-center">
                      <div>
                        <p className="text-white text-sm font-medium">{doctor.name}</p>
                        <p className="text-slate-400 text-xs">{doctor.experience}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${doctor.available ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                        {doctor.available ? 'Available' : 'Busy'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
