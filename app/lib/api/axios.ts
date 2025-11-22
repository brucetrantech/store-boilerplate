import axios, { AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '~/store/useAuthStore';

interface ApiResponse<T> {
  status: number;
  data: {
    results: T | null;
    code: number;
    message: string;
  };
}

interface ApiError {
  code: number;
  message: string;
}

const axiosInstance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = useAuthStore.getState().token;
    
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    // Return standardized response directly
    return response;
  },
  (error: AxiosError<any>) => {
    const apiError: ApiError = {
      code: error.response?.data?.code || error.response?.status || 500,
      message: error.response?.data?.message || error.message || 'An error occurred',
    };
    
    // Handle unauthorized errors
    if (apiError.code === 401) {
      useAuthStore.getState().logout();
    }
    
    return Promise.reject(apiError);
  }
);

// API helper methods
export const api = {
  get: async <T>(url: string, params?: any): Promise<T> => {
    const response = await axiosInstance.get(url, { params });
    return response.data.results || response.data;
  },

  post: async <T>(url: string, data?: any): Promise<T> => {
    const response = await axiosInstance.post(url, data);
    return response.data.results || response.data;
  },

  put: async <T>(url: string, data?: any): Promise<T> => {
    const response = await axiosInstance.put(url, data);
    return response.data.results || response.data;
  },

  patch: async <T>(url: string, data?: any): Promise<T> => {
    const response = await axiosInstance.patch(url, data);
    return response.data.results || response.data;
  },

  delete: async <T>(url: string): Promise<T> => {
    const response = await axiosInstance.delete(url);
    return response.data.results || response.data;
  },
};

export default axiosInstance;
