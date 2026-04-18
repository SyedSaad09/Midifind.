import React, { useState } from 'react';
import { DOCTORS_DATA } from '../data/dummyData';
import { Stethoscope, ChevronDown, ChevronUp } from 'lucide-react';

const DoctorsSection: React.FC = () => {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const toggleCategory = (category: string) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  return (
    <div className="bg-slate-900/40 backdrop-blur-md rounded-xl p-4 md:p-6 border border-slate-800/50 shadow-lg relative z-10">
      <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <Stethoscope className="w-6 h-6 text-blue-400" />
        Specialists
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.keys(DOCTORS_DATA).map((category) => (
          <div
            key={category}
            className="bg-slate-800/60 rounded-lg p-4 cursor-pointer hover:bg-slate-700/60 transition-all duration-300"
            onClick={() => toggleCategory(category)}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-white text-sm">{category}</h3>
              {expandedCategory === category ? (
                <ChevronUp className="w-4 h-4 text-blue-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-blue-400" />
              )}
            </div>
            <p className="text-xs text-slate-400">{DOCTORS_DATA[category as keyof typeof DOCTORS_DATA].length} doctors</p>
            {expandedCategory === category && (
              <div className="mt-3 space-y-2">
                {DOCTORS_DATA[category as keyof typeof DOCTORS_DATA].map((doctor) => (
                  <div key={doctor.id} className="bg-slate-700/50 rounded p-2">
                    <p className="text-xs font-medium text-white">{doctor.name}</p>
                    <p className="text-xs text-slate-400">{doctor.experience}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${doctor.available ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                      {doctor.available ? 'Available' : 'Busy'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorsSection;