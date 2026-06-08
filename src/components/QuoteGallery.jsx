import React, { useState } from 'react';
import QuoteCard from './QuoteCard';
import Loader from './Loader';

const QuoteGallery = ({ quotes, loading, error }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [exitingIndex, setExitingIndex] = useState(null);

  if (loading) return <Loader />;
  if (error) return (
    <div className="text-center py-20">
      <p className="text-red-400 font-light tracking-wide">{error}</p>
    </div>
  );
  if (!quotes || quotes.length === 0) return (
    <div className="text-center py-20">
      <p className="text-neutral-500 font-light tracking-wide">No quotes found. Try adjusting the limit.</p>
    </div>
  );

  const handleNext = () => {
    if (exitingIndex !== null) return;

    setExitingIndex(currentIndex);
    
    setTimeout(() => {
      setCurrentIndex(prev => (prev < quotes.length - 1 ? prev + 1 : 0));
      setExitingIndex(null);
    }, 500);
  };

  const visibleQuotes = quotes.slice(currentIndex, currentIndex + 6);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="relative w-full max-w-lg h-[450px] flex items-center justify-center">
        {visibleQuotes.map((quote, index) => {
          const absoluteIndex = currentIndex + index;
          return (
            <QuoteCard 
              key={quote.id || absoluteIndex} 
              quote={quote} 
              index={index} 
              isActive={index === 0} 
              isExiting={absoluteIndex === exitingIndex}
              onNext={handleNext}
            />
          );
        })}
      </div>
      
      <div className="absolute bottom-12 left-0 right-0 flex flex-col items-center space-y-4">
        <p className="text-xs uppercase tracking-widest text-neutral-600 font-medium">
          {currentIndex + 1} / {quotes.length}
        </p>
        <div className="text-neutral-700 text-[10px] uppercase tracking-tighter animate-bounce">
          Click to swipe
        </div>
      </div>
    </div>
  );
};

export default QuoteGallery;
