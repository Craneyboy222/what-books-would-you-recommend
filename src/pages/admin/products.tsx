import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import ProductManagement from '../../components/ProductManagement';

const AdminProductsPage: React.FC = () => {
  const products = useSelector((state: RootState) => state.admin.products);

  return (
    <div className="p-4">
      <ProductManagement products={products} />
    </div>
  );
};

export default AdminProductsPage;