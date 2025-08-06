import React from 'react';

interface SortProps {
  options: string[];
  selectedOption: string;
  onSortChange: (option: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, selectedOption, onSortChange }) => {
  return (
    <div className="flex items-center space-x-2">
      <label htmlFor="sort" className="sr-only">
        Sort
      </label>
      <select
        id="sort"
        className="p-2 border rounded-lg"
        value={selectedOption}
        onChange={(e) => onSortChange(e.target.value)}
        aria-label="Sort Options"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Sort;