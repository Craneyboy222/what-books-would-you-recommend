import React, { useState } from 'react';

interface SearchProps {
  onSearch: (query: string) => void;
}

const Search: React.FC<SearchProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    onSearch(query);
  };

  return (
    <div className="flex items-center border rounded-lg">
      <input
        type="text"
        className="flex-grow p-2 rounded-l-lg"
        placeholder="Search books or authors..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search"
      />
      <button
        className="bg-blue-500 text-white p-2 rounded-r-lg"
        onClick={handleSearch}
        aria-label="Search Button"
      >
        Search
      </button>
    </div>
  );
};

export default Search;