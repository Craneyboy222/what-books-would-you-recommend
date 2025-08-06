import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import OrderList from '../components/OrderList';

const OrdersPage: React.FC = () => {
  const orders = useSelector((state: RootState) => state.orders.list);

  return (
    <div className="p-4">
      <OrderList orders={orders} />
    </div>
  );
};

export default OrdersPage;