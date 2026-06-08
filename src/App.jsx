import { useState, useEffect, useCallback } from 'react';
import QuoteControls from './components/QuoteControls';
import QuoteGallery from './components/QuoteGallery';

function App() {
  const [limit, setLimit] = useState(10);
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchQuotes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`https://api.freeapi.app/api/v1/public/quotes?page=1&limit=${limit}`);
      if (!response.ok) {
        throw new Error('Failed to fetch quotes');
      }
      const result = await response.json();
      
      const quotesData = result.data?.data || [];
      setQuotes(quotesData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [limit]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchQuotes();
  }, [fetchQuotes]);

  return (
    <div className="min-h-screen bg-neutral-950 selection:bg-amber-400 selection:text-neutral-950 grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
      <div className="flex items-center justify-center p-8 lg:p-16 z-10">
        <QuoteControls 
          limit={limit} 
          setLimit={setLimit} 
          onFetch={fetchQuotes} 
          isLoading={loading} 
        />
      </div>
      
      <div className="relative flex items-center justify-center p-6">
        <QuoteGallery 
          quotes={quotes} 
          loading={loading} 
          error={error} 
        />
      </div>
    </div>
  );
}

export default App;
