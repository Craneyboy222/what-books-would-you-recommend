import React, { useState } from 'react';

interface MenuItem {
  label: string;
  href: string;
}

interface MenuProps {
  items: MenuItem[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  const [activeItem, setActiveItem] = useState<string | null>(null);

  return (
    <nav className="bg-white shadow-md">
      <ul className="flex space-x-4 p-4">
        {items.map((item, index) => (
          <li key={index} className="relative">
            <a
              href={item.href}
              className={`text-gray-700 hover:text-gray-900 ${activeItem === item.label ? 'font-bold' : ''}`}
              onClick={() => setActiveItem(item.label)}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;
