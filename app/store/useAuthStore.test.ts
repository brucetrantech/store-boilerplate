import { renderHook, act } from '@testing-library/react';
import { useAuthStore } from './useAuthStore';

describe('useAuthStore', () => {
  beforeEach(() => {
    const { logout } = useAuthStore.getState();
    logout();
    localStorage.clear();
  });

  it('should have initial state', () => {
    const { token, user, isAuthenticated } = useAuthStore.getState();
    expect(token).toBeNull();
    expect(user).toBeNull();
    expect(isAuthenticated).toBe(false);
  });

  it('should set token and user', () => {
    const { result } = renderHook(() => useAuthStore());
    
    const testUser = {
      id: '1',
      email: 'test@example.com',
      name: 'Test User',
      role: 'user' as const,
    };

    act(() => {
      result.current.setToken('test-token', testUser);
    });

    expect(result.current.token).toBe('test-token');
    expect(result.current.user).toEqual(testUser);
    expect(result.current.isAuthenticated).toBe(true);
  });

  it('should logout and clear state', () => {
    const { result } = renderHook(() => useAuthStore());
    
    const testUser = {
      id: '1',
      email: 'test@example.com',
      name: 'Test User',
      role: 'user' as const,
    };

    act(() => {
      result.current.setToken('test-token', testUser);
    });

    act(() => {
      result.current.logout();
    });

    expect(result.current.token).toBeNull();
    expect(result.current.user).toBeNull();
    expect(result.current.isAuthenticated).toBe(false);
  });

  it('should persist to localStorage', () => {
    const { result } = renderHook(() => useAuthStore());
    
    const testUser = {
      id: '1',
      email: 'test@example.com',
      name: 'Test User',
      role: 'user' as const,
    };

    act(() => {
      result.current.setToken('test-token', testUser);
    });

    const stored = localStorage.getItem('auth-storage');
    expect(stored).toBeTruthy();
    if (stored) {
      const parsed = JSON.parse(stored);
      expect(parsed.state.token).toBe('test-token');
      expect(parsed.state.isAuthenticated).toBe(true);
    }
  });
});
