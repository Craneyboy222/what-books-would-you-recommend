import React from 'react';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
}

const Icon: React.FC<IconProps> = ({ name, size = 24, color = 'currentColor' }) => (
  <svg
    className="icon"
    fill={color}
    width={size}
    height={size}
    aria-hidden="true"
  >
    <use xlinkHref={`#${name}`} />
  </svg>
);

export default Icon;