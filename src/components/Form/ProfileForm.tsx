import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch } from 'react-redux';
import { updateProfile } from '../../store/actions/profileActions';

interface ProfileFormInputs {
  username: string;
  email: string;
  region: string;
}

const schema = yup.object().shape({
  username: yup.string().required('Username is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  region: yup.string().required('Region is required'),
});

const ProfileForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProfileFormInputs>({
    resolver: yupResolver(schema),
  });
  const dispatch = useDispatch();

  const onSubmit = async (data: ProfileFormInputs) => {
    try {
      await dispatch(updateProfile(data));
      // Show success message
    } catch (error) {
      console.error('Profile update failed', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Profile Form">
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
        <label htmlFor="region" className="block text-sm font-medium text-gray-700">Region</label>
        <input
          type="text"
          id="region"
          {...register('region')}
          className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
          aria-invalid={!!errors.region}
        />
        {errors.region && <span role="alert" className="text-red-600">{errors.region.message}</span>}
      </div>

      <button type="submit" className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md" disabled={isSubmitting}>
        {isSubmitting ? 'Updating...' : 'Update Profile'}
      </button>
    </form>
  );
};

export default ProfileForm;