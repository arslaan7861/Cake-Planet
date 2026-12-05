import axios, { AxiosInstance } from 'axios';
import { ApiClientConfig } from './types';

export function createApiClient(config: ApiClientConfig): AxiosInstance {
  const instance = axios.create({
    baseURL: config.baseURL,
    timeout: 15000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  instance.interceptors.request.use(async (req) => {
    if (config.getToken) {
      const token = await config.getToken();
      if (token && req.headers) {
        req.headers.Authorization = `Bearer ${token}`;
      }
    }
    return req;
  });

  instance.interceptors.response.use(
    (res) => res,
    (error) => {
      if (error.response?.status === 401 && config.onUnauthorized) {
        config.onUnauthorized();
      }
      return Promise.reject(error);
    }
  );

  return instance;
}
