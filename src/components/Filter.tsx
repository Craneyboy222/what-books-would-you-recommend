import React from 'react';

interface FilterProps {
  options: string[];
  selectedOption: string;
  onFilterChange: (option: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, selectedOption, onFilterChange }) => {
  return (
    <div className="flex items-center space-x-2">
      <label htmlFor="filter" className="sr-only">
        Filter
      </label>
      <select
        id="filter"
        className="p-2 border rounded-lg"
        value={selectedOption}
        onChange={(e) => onFilterChange(e.target.value)}
        aria-label="Filter Options"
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

export default Filter;