import React from 'react';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

const Loading: React.FC = () => {
  return (
    <div role="status" aria-live="polite" className="flex items-center justify-center h-full">
      <AiOutlineLoading3Quarters className="animate-spin text-blue-500" size={24} />
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default Loading;