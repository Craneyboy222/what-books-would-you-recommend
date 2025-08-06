import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import OrderManagement from '../../components/OrderManagement';

const AdminOrdersPage: React.FC = () => {
  const orders = useSelector((state: RootState) => state.admin.orders);

  return (
    <div className="p-4">
      <OrderManagement orders={orders} />
    </div>
  );
};

export default AdminOrdersPage;