import axios from 'axios';
import { getSession, signOut } from 'next-auth/react';

const axiosAuth = () => {
  const defaultOptions = {
    baseURL: process.env.API_BASE_URL,
    headers: {
      'Content-Type': 'application/json',
    },

    withCredentials: true,
  };

  const instance = axios.create(defaultOptions);

  // interceptor request
  instance.interceptors.request.use(async (config) => {
    const session = await getSession();
    const token = session?.user?.auth_token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  });

  //  interceptor response
  instance.interceptors.response.use(
    async (response) => {
      return response;
    },
    async (error) => {
      if (error?.response?.status === 401) signOut();

      return Promise.reject(error);
    },
  );

  return instance;
};

export default axiosAuth();
