import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import OrderDetail from '../../components/OrderDetail';
import { useParams } from 'react-router-dom';

const OrderDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const order = useSelector((state: RootState) => state.orders.details[id]);

  return (
    <div className="p-4">
      {order ? <OrderDetail order={order} /> : <p>Order not found</p>}
    </div>
  );
};

export default OrderDetailPage;