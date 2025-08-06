import { useState, useEffect } from 'react';
import axios from 'axios';

interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface UseApiProps {
  url: string;
  method?: 'GET' | 'POST';
  body?: any;
  headers?: any;
}

export function useApi<T>({ url, method = 'GET', body = null, headers = {} }: UseApiProps): ApiState<T> {
  const [state, setState] = useState<ApiState<T>>({ data: null, loading: true, error: null });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios({ url, method, data: body, headers });
        setState({ data: response.data, loading: false, error: null });
      } catch (error) {
        setState({ data: null, loading: false, error: error.message });
      }
    };
    fetchData();
  }, [url, method, body, headers]);

  return state;
}
