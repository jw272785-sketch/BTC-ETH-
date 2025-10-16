
import React from 'react';

interface LoaderProps {
  message: string;
}

const Loader: React.FC<LoaderProps> = ({ message }) => {
  return (
    <div className="mt-6 flex flex-col items-center justify-center text-center p-4">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-400"></div>
      <p className="mt-4 text-sky-300">{message || 'Loading...'}</p>
    </div>
  );
};

export default Loader;
