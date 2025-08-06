import React, { ReactNode } from 'react';
import { useState } from 'react';

interface TooltipProps {
  content: string;
  children: ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ content, children }) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative inline-block">
      <div
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        className="cursor-pointer"
      >
        {children}
      </div>
      {visible && (
        <div className="absolute z-10 w-32 p-2 bg-gray-700 text-white text-sm rounded-md">
          {content}
        </div>
      )}
    </div>
  );
};

export default Tooltip;
