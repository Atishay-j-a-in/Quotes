
const QuoteControls = ({ limit, setLimit, onFetch, isLoading }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6">
      <h1 className="text-4xl md:text-6xl font-serif italic text-white mb-8 text-center tracking-tight">
        Whispers of <span className="text-amber-400">Wisdom</span>
      </h1>
      
      <div className="flex flex-col sm:flex-row items-center gap-4 p-2 bg-neutral-900/60 rounded-full border border-neutral-800 backdrop-blur-md transition-all duration-300 focus-within:border-amber-400/50 focus-within:ring-1 focus-within:ring-amber-400/30">
        <div className="flex items-center px-4">
          <span className="text-xs uppercase tracking-widest text-neutral-500 mr-3 font-medium">Limit</span>
          <input 
            type="number" 
            value={limit} 
            onChange={(e) => setLimit(Math.max(1, parseInt(e.target.value) || 1))}
            className="bg-transparent text-amber-400 font-medium w-12 outline-none text-center"
            min="1"
          />
        </div>
        
        <button 
          onClick={onFetch}
          disabled={isLoading}
          className="px-8 py-3 bg-amber-400 text-neutral-950 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-amber-300 active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(251,191,36,0.3)]"
        >
          {isLoading ? 'Fetching...' : 'Discover'}
        </button>
      </div>
    </div>
  );
};

export default QuoteControls;
