import React from 'react';
import { useForm } from 'react-hook-form';

interface SearchFormInputs {
  query: string;
}

const SearchForm: React.FC = () => {
  const { register, handleSubmit } = useForm<SearchFormInputs>();

  const onSubmit = (data: SearchFormInputs) => {
    console.log('Searching for:', data.query);
    // Implement search logic
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Search Form">
      <div className="flex items-center">
        <input
          type="text"
          {...register('query')}
          placeholder="Search for books or authors"
          className="flex-grow px-4 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          aria-label="Search query"
        />
        <button type="submit" className="ml-2 bg-indigo-600 text-white py-2 px-4 rounded-md">
          Search
        </button>
      </div>
    </form>
  );
};

export default SearchForm;