import React from 'react';
import { useForm } from 'react-hook-form';

interface FilterFormInputs {
  genre: string;
  author: string;
}

const FilterForm: React.FC = () => {
  const { register, handleSubmit } = useForm<FilterFormInputs>();

  const onSubmit = (data: FilterFormInputs) => {
    console.log('Filtering with:', data);
    // Implement filtering logic
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Filter Form" className="space-y-4">
      <div className="flex items-center">
        <label htmlFor="genre" className="block mr-4 text-sm font-medium text-gray-700">Genre</label>
        <input
          type="text"
          id="genre"
          {...register('genre')}
          className="flex-grow px-4 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          aria-label="Filter by genre"
        />
      </div>

      <div className="flex items-center">
        <label htmlFor="author" className="block mr-4 text-sm font-medium text-gray-700">Author</label>
        <input
          type="text"
          id="author"
          {...register('author')}
          className="flex-grow px-4 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          aria-label="Filter by author"
        />
      </div>

      <button type="submit" className="bg-indigo-600 text-white py-2 px-4 rounded-md">
        Apply Filters
      </button>
    </form>
  );
};

export default FilterForm;