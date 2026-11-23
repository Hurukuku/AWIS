import axios from 'axios';

import {
  useAuthStore,
} from '../store/useAuthStore';

export const apiClient =
  axios.create({
    baseURL:
      import.meta.env.VITE_API_URL,
    timeout: 10000,
    headers: {
      Accept: 'application/json',
    },
  });

apiClient.interceptors.request.use(
  (config) => {
    const user =
      useAuthStore.getState().user;

    if (user?.token) {
      config.headers.Authorization =
        `Bearer ${user.token}`;
    }

    return config;
  },
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore
        .getState()
        .logout();
    }

    const data = error.response?.data;
    if (typeof data === 'string' && data.trim().length > 0) {
      error.message = data;
    } else if (Array.isArray(data) && data.length > 0) {
      error.message = data.join(' ');
    }

    return Promise.reject(error);
  },
);
