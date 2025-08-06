import React from 'react';

interface BadgeProps {
  label: string;
  color?: 'blue' | 'red' | 'green' | 'yellow';
}

const Badge: React.FC<BadgeProps> = ({ label, color = 'blue' }) => {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-800',
    red: 'bg-red-100 text-red-800',
    green: 'bg-green-100 text-green-800',
    yellow: 'bg-yellow-100 text-yellow-800',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClasses[color]}`}>
      {label}
    </span>
  );
};

export default Badge;
