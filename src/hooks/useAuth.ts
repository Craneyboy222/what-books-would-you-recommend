import { useState } from 'react';
import axios from 'axios';

interface AuthState {
  isAuthenticated: boolean;
  user: any;
  loading: boolean;
  error: string | null;
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    loading: false,
    error: null,
  });

  const login = async (username: string, password: string) => {
    setState({ ...state, loading: true });
    try {
      const response = await axios.post('/api/auth/login', { username, password });
      setState({ isAuthenticated: true, user: response.data.user, loading: false, error: null });
    } catch (error) {
      setState({ ...state, loading: false, error: error.response.data.message });
    }
  };

  const register = async (username: string, email: string, password: string) => {
    setState({ ...state, loading: true });
    try {
      const response = await axios.post('/api/auth/register', { username, email, password });
      setState({ isAuthenticated: true, user: response.data.user, loading: false, error: null });
    } catch (error) {
      setState({ ...state, loading: false, error: error.response.data.message });
    }
  };

  const logout = () => {
    setState({ isAuthenticated: false, user: null, loading: false, error: null });
  };

  return { ...state, login, register, logout };
}
