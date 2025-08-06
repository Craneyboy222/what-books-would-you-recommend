import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import CategoryList from '../components/CategoryList';

const CategoriesPage: React.FC = () => {
  const categories = useSelector((state: RootState) => state.categories.list);

  return (
    <div className="p-4">
      <CategoryList categories={categories} />
    </div>
  );
};

export default CategoriesPage;