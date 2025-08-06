import React from 'react';
import { ChevronRightIcon } from '@heroicons/react/solid';

interface BreadcrumbProps {
  items: { label: string; href: string }[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav className="flex" aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-3">
        {items.map((item, index) => (
          <li key={index} className="inline-flex items-center">
            <a href={item.href} className="text-sm font-medium text-gray-700 hover:text-gray-900">
              {item.label}
            </a>
            {index < items.length - 1 && <ChevronRightIcon className="w-4 h-4 mx-2 text-gray-400" />}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
