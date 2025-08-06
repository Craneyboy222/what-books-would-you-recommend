import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import ProfileDetails from '../components/ProfileDetails';

const ProfilePage: React.FC = () => {
  const userProfile = useSelector((state: RootState) => state.user.profile);

  return (
    <div className="p-4">
      <ProfileDetails profile={userProfile} />
    </div>
  );
};

export default ProfilePage;