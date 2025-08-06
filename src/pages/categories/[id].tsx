import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import CategoryDetail from '../../components/CategoryDetail';
import { useParams } from 'react-router-dom';

const CategoryDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const category = useSelector((state: RootState) => state.categories.details[id]);

  return (
    <div className="p-4">
      {category ? <CategoryDetail category={category} /> : <p>Category not found</p>}
    </div>
  );
};

export default CategoryDetailPage;