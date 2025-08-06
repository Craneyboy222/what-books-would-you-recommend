import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import ProductDetail from '../../components/ProductDetail';
import { useParams } from 'react-router-dom';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = useSelector((state: RootState) => state.products.details[id]);

  return (
    <div className="p-4">
      {product ? <ProductDetail product={product} /> : <p>Product not found</p>}
    </div>
  );
};

export default ProductDetailPage;