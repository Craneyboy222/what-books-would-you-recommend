import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import ProductList from '../components/ProductList';

const ProductsPage: React.FC = () => {
  const products = useSelector((state: RootState) => state.products.list);

  return (
    <div className="p-4">
      <ProductList products={products} />
    </div>
  );
};

export default ProductsPage;