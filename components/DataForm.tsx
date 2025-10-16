import React, { useState } from 'react';
import type { FetchParams } from '../types';

interface DataFormProps {
  onSubmit: (params: FetchParams) => void;
  isLoading: boolean;
}

const DownloadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);


const DataForm: React.FC<DataFormProps> = ({ onSubmit, isLoading }) => {
  const [symbol, setSymbol] = useState('ETHUSDT');
  const [interval, setInterval] = useState('15m');
  const [startDate, setStartDate] = useState('2024-01-01T00:00');
  const [endDate, setEndDate] = useState('2024-01-02T00:00');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (new Date(startDate) >= new Date(endDate)) {
      setError('End date must be after start date.');
      return;
    }
    setError(null);
    onSubmit({ symbol, interval, startDate, endDate });
  };
  
  const intervals = [
    '1m', '3m', '5m', '15m', '30m', '1h', '2h', '4h', '6h', '8h', '12h', '1d', '3d', '1w', '1M'
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="symbol" className="block text-sm font-medium text-sky-300 mb-2">
            Symbol
          </label>
          <input
            type="text"
            id="symbol"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value.toUpperCase())}
            className="w-full bg-slate-700/50 border border-slate-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition"
            placeholder="e.g., ETHUSDT"
            required
          />
        </div>
        <div>
          <label htmlFor="interval" className="block text-sm font-medium text-sky-300 mb-2">
            Interval
          </label>
          <select
             id="interval"
             value={interval}
             onChange={(e) => setInterval(e.target.value)}
             className="w-full bg-slate-700/50 border border-slate-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition appearance-none"
           >
             {intervals.map(i => <option key={i} value={i}>{i}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="start-date" className="block text-sm font-medium text-sky-300 mb-2">
            Start Date & Time
          </label>
          <input
            type="datetime-local"
            id="start-date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full bg-slate-700/50 border border-slate-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition"
            required
          />
        </div>
        <div>
          <label htmlFor="end-date" className="block text-sm font-medium text-sky-300 mb-2">
            End Date & Time
          </label>
          <input
            type="datetime-local"
            id="end-date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full bg-slate-700/50 border border-slate-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition"
            required
          />
        </div>
      </div>
      
      {error && <p className="text-red-400 text-sm text-center">{error}</p>}
      
      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex items-center justify-center bg-sky-600 hover:bg-sky-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:scale-100"
      >
        {isLoading ? (
          'Fetching Data...'
        ) : (
          <>
            <DownloadIcon />
            Fetch & Download CSV
          </>
        )}
      </button>
    </form>
  );
};

export default DataForm;