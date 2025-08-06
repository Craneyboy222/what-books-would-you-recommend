import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import UserAnalytics from '../components/UserAnalytics';

const DashboardPage: React.FC = () => {
  const userData = useSelector((state: RootState) => state.user.data);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <UserAnalytics data={userData} />
    </div>
  );
};

export default DashboardPage;