import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { login } from '../store/authSlice';
import LoginForm from '../components/LoginForm';

const LoginPage: React.FC = () => {
  const dispatch = useDispatch();
  const authError = useSelector((state: RootState) => state.auth.error);

  const handleLogin = (credentials: { username: string; password: string }) => {
    dispatch(login(credentials));
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <LoginForm onSubmit={handleLogin} error={authError} />
    </div>
  );
};

export default LoginPage;