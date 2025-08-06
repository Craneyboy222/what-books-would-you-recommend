import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { register } from '../store/authSlice';
import RegisterForm from '../components/RegisterForm';

const RegisterPage: React.FC = () => {
  const dispatch = useDispatch();
  const registrationError = useSelector((state: RootState) => state.auth.registrationError);

  const handleRegister = (userInfo: { username: string; email: string; password: string }) => {
    dispatch(register(userInfo));
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <RegisterForm onSubmit={handleRegister} error={registrationError} />
    </div>
  );
};

export default RegisterPage;