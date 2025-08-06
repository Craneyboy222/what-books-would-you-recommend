import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import UserManagement from '../../components/UserManagement';

const AdminUsersPage: React.FC = () => {
  const users = useSelector((state: RootState) => state.admin.users);

  return (
    <div className="p-4">
      <UserManagement users={users} />
    </div>
  );
};

export default AdminUsersPage;