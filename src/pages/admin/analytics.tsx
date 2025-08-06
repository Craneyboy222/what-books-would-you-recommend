import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import AnalyticsDashboard from '../../components/AnalyticsDashboard';

const AdminAnalyticsPage: React.FC = () => {
  const analyticsData = useSelector((state: RootState) => state.admin.analytics);

  return (
    <div className="p-4">
      <AnalyticsDashboard data={analyticsData} />
    </div>
  );
};

export default AdminAnalyticsPage;