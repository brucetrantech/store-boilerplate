import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { logger } from '~/lib/zustand-logger';

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  setToken: (token: string, user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  logger(
    persist(
      (set) => ({
        token: null,
        user: null,
        isAuthenticated: false,
        setToken: (token, user) =>
          set({ token, user, isAuthenticated: true }),
        logout: () =>
          set({ token: null, user: null, isAuthenticated: false }),
      }),
      {
        name: 'auth-storage',
      }
    ),
    'Auth Store'
  )
);
