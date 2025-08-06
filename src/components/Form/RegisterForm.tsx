import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch } from 'react-redux';
import { registerUser } from '../../store/actions/authActions';

interface RegisterFormInputs {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const schema = yup.object().shape({
  username: yup.string().required('Username is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Confirm Password is required'),
});

const RegisterForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterFormInputs>({
    resolver: yupResolver(schema),
  });
  const dispatch = useDispatch();

  const onSubmit = async (data: RegisterFormInputs) => {
    try {
      await dispatch(registerUser(data));
      // Redirect or show success message
    } catch (error) {
      console.error('Registration failed', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Register Form">
      <div className="mb-4">
        <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
        <input
          type="text"
          id="username"
          {...register('username')}
          className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
          aria-invalid={!!errors.username}
        />
        {errors.username && <span role="alert" className="text-red-600">{errors.username.message}</span>}
      </div>

      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
        <input
          type="email"
          id="email"
          {...register('email')}
          className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
          aria-invalid={!!errors.email}
        />
        {errors.email && <span role="alert" className="text-red-600">{errors.email.message}</span>}
      </div>

      <div className="mb-4">
        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
        <input
          type="password"
          id="password"
          {...register('password')}
          className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
          aria-invalid={!!errors.password}
        />
        {errors.password && <span role="alert" className="text-red-600">{errors.password.message}</span>}
      </div>

      <div className="mb-4">
        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">Confirm Password</label>
        <input
          type="password"
          id="confirmPassword"
          {...register('confirmPassword')}
          className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
          aria-invalid={!!errors.confirmPassword}
        />
        {errors.confirmPassword && <span role="alert" className="text-red-600">{errors.confirmPassword.message}</span>}
      </div>

      <button type="submit" className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md" disabled={isSubmitting}>
        {isSubmitting ? 'Registering...' : 'Register'}
      </button>
    </form>
  );
};

export default RegisterForm;