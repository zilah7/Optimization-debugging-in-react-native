import React, { useState } from 'react';
import { CardData } from '../types';

interface SwipeableCardProps {
  data: CardData;
  onSwipe: (id: number) => void;
}

// Optimization Technique: React.memo to prevent unnecessary re-renders
const SwipeableCard: React.FC<SwipeableCardProps> = React.memo(({ data, onSwipe }) => {
  const [isSwiping, setIsSwiping] = useState(false);

  // ⬇️ pastikan ID selalu number
  const numericId = Number(data.id);

  const handleSwipeClick = () => {
    setIsSwiping(true);
    setTimeout(() => {
      onSwipe(numericId); // ✅ FIX
    }, 300);
  };

  console.log(`[RENDER] SwipeableCard: ${data.title}`);

  return (
    <div
      className={`
        bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden
        transition-all duration-300 ease-out
        hover:shadow-xl hover:-translate-y-1
        ${isSwiping
          ? 'opacity-0 translate-x-full scale-90 blur-sm pointer-events-none'
          : 'opacity-100 translate-x-0'}
      `}
    >
      <div className="h-48 overflow-hidden relative">
        <img
          src={data.image}
          alt={data.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-4 left-4">
          <span className="bg-indigo-500 text-white text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded">
            Component
          </span>
          <h3 className="text-white font-bold text-lg leading-tight mt-1">
            {data.title}
          </h3>
        </div>
      </div>

      <div className="p-5">
        <p className="text-slate-500 text-sm leading-relaxed mb-6">
          {data.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex -space-x-2">
            {[1, 2, 3].map(i => (
              <div
                key={i}
                className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 overflow-hidden"
              >
                <img
                  src={`https://picsum.photos/seed/${numericId + i}/32/32`}
                  alt="user"
                />
              </div>
            ))}
          </div>

          <button
            onClick={handleSwipeClick}
            className="flex items-center gap-2 text-indigo-600 font-bold text-sm hover:text-indigo-800 transition-colors group"
          >
            Swipe Out
            <i className="fas fa-arrow-right transition-transform group-hover:translate-x-1"></i>
          </button>
        </div>
      </div>
    </div>
  );
});

export default SwipeableCard;
