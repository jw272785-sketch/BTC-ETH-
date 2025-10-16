import React, { useState, useCallback } from 'react';
import type { FetchParams } from './types';
import { fetchKlines } from './services/binanceService';
import DataForm from './components/DataForm';
import Loader from './components/Loader';
import Header from './components/Header';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [progressMessage, setProgressMessage] = useState<string>('');

  const handleDownload = useCallback((csvContent: string, params: FetchParams) => {
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);

    const formatFilenameDate = (dateString: string) => 
      dateString.replace('T', '_').replace(/:/g, '-');

    const filename = `${params.symbol}_${params.interval}_${formatFilenameDate(params.startDate)}_to_${formatFilenameDate(params.endDate)}.csv`;
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, []);

  const handleSubmit = useCallback(async (params: FetchParams) => {
    setIsLoading(true);
    setError(null);
    setProgressMessage('Initializing data fetch...');

    try {
      const onProgress = (message: string) => {
        setProgressMessage(message);
      };
      
      const csvData = await fetchKlines(params, onProgress);
      
      if (csvData) {
        setProgressMessage('Data processed. Preparing download...');
        handleDownload(csvData, params);
        setProgressMessage('Download complete!');
      } else {
        setError('No data found for the specified range.');
        setProgressMessage('');
      }

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to fetch data: ${errorMessage}`);
      setProgressMessage('');
    } finally {
      setIsLoading(false);
      setTimeout(() => setProgressMessage(''), 5000); // Clear message after 5s
    }
  }, [handleDownload]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-2xl mx-auto">
        <Header />
        <main className="bg-slate-800/50 backdrop-blur-sm shadow-2xl rounded-xl p-6 md:p-8 border border-slate-700">
          <p className="text-slate-400 mb-6 text-center">
            Enter the details below to download historical market data from Binance.
          </p>
          <DataForm onSubmit={handleSubmit} isLoading={isLoading} />
          
          {isLoading && <Loader message={progressMessage} />}
          
          {error && (
            <div className="mt-6 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg text-center">
              <p className="font-bold">Error</p>
              <p>{error}</p>
            </div>
          )}

          {!isLoading && !error && progressMessage && (
             <div className="mt-6 p-4 bg-green-900/50 border border-green-700 text-green-300 rounded-lg text-center">
                <p>{progressMessage}</p>
             </div>
          )}
        </main>
        <footer className="text-center mt-8 text-slate-500 text-sm">
          <p>Powered by React, Tailwind CSS, and the Binance Vision API.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;