import React from 'react';

const QuoteCard = ({ quote, index, isActive, isExiting, onNext }) => {
  // Calculate stack offsets
  const stackIndex = index; 
  const offsetY = stackIndex * 12;
  const offsetX = stackIndex * 4;
  const scale = 1 - stackIndex * 0.04;
  const rotation = stackIndex * 2;

  // Top card must be completely opaque (opacity 1)
  const opacity = isActive ? 1 : 1 - stackIndex * 0.2;

  return (
    <div 
      onClick={onNext}
      className={`absolute w-full max-w-lg p-8 rounded-3xl bg-neutral-900 border border-neutral-800 transition-all duration-500 ease-out cursor-pointer shadow-2xl
        ${isExiting ? 'translate-x-[150%] rotate-12 opacity-0' : ''}
      `}
      style={{ 
        transform: isExiting 
          ? undefined 
          : `translate(${offsetX}px, ${ offsetY}px) scale(${scale}) rotate(${rotation}deg)`,
        opacity: isExiting ? 0 : opacity,
        zIndex: 100 - stackIndex
      }}
    >
      <div className="absolute top-6 right-8 text-7xl text-amber-400/10 font-serif leading-none pointer-events-none">
        &ldquo;
      </div>

      <div className="relative z-10">
        <p className="text-2xl md:text-3xl font-serif italic text-neutral-200 leading-relaxed mb-8">
          {quote.content}
        </p>
        
        <div className="flex items-center space-x-3">
          <div className="w-12 h-[1px] bg-amber-400/40"></div>
          <span className="text-sm uppercase tracking-widest text-amber-400/70 font-medium">
            {quote.author}
          </span>
        </div>
      </div>

      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-amber-400/[0.05] to-transparent pointer-events-none border border-amber-400/10"></div>
    </div>
  );
};

export default QuoteCard;


