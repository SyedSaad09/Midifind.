import React from 'react';
import { REVIEWS_DATA } from '../data/dummyData';
import { Star } from 'lucide-react';

const ReviewsSection: React.FC = () => {
  return (
    <div className="bg-slate-900/40 backdrop-blur-md rounded-xl p-4 md:p-6 border border-slate-800/50 shadow-lg relative z-10">
      <h2 className="text-xl font-bold text-white mb-4">Customer Reviews</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {REVIEWS_DATA.map((review) => (
          <div key={review.id} className="bg-slate-800/60 rounded-lg p-4 hover:bg-slate-700/60 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-white">{review.userName}</h3>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-slate-500'}`}
                  />
                ))}
              </div>
            </div>
            <p className="text-slate-300 text-sm">{review.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewsSection;