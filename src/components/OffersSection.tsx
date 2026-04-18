import React from 'react';
import { OFFERS_DATA } from '../data/dummyData';

const OffersSection: React.FC = () => {
  return (
    <div className="bg-slate-900/40 backdrop-blur-md rounded-xl p-4 md:p-6 border border-slate-800/50 shadow-lg relative z-10">
      <h2 className="text-xl font-bold text-white mb-4">Special Offers</h2>
      <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
        {OFFERS_DATA.map((offer) => (
          <div
            key={offer.id}
            className={`flex-shrink-0 w-64 bg-gradient-to-r ${offer.gradient} rounded-lg p-4 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105`}
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-sm">{offer.hospitalName}</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${offer.tagColor} text-white`}>
                {offer.tag}
              </span>
            </div>
            <p className="text-sm opacity-90">{offer.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OffersSection;