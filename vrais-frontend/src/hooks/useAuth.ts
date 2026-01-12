'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Cookies from 'js-cookie';

interface User {
  id: string;
  email: string;
  username: string;
  role: string;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    const token = Cookies.get('vrais_token');
    const userStr = typeof window !== 'undefined' ? localStorage.getItem('vrais_user') : null;

    if (token && userStr) {
      try {
        const userData = JSON.parse(userStr);
        setUser(userData);
        setIsAuthenticated(true);
      } catch {
        setUser(null);
        setIsAuthenticated(false);
      }
    } else {
      setUser(null);
      setIsAuthenticated(false);
    }
    setIsLoading(false);
  };

  const logout = () => {
    Cookies.remove('vrais_token');
    if (typeof window !== 'undefined') {
      localStorage.removeItem('vrais_user');
    }
    setUser(null);
    setIsAuthenticated(false);
  };

  return { user, isLoading, isAuthenticated, logout, checkAuth };
}

// Hook for protected routes - redirects to login if not authenticated
export function useRequireAuth(redirectTo = '/login') {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace(redirectTo);
    }
  }, [isAuthenticated, isLoading, router, redirectTo]);

  return { isAuthenticated, isLoading };
}

// Hook for auth pages - redirects to dashboard if already authenticated
export function useRedirectIfAuth(redirectTo = '/dashboard') {
  const { isAuthenticated, isLoading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // If user is on auth page and is authenticated, log them out first
    if (!isLoading && isAuthenticated && (pathname === '/login' || pathname === '/register')) {
      // Clear auth state when visiting auth pages
      logout();
    }
  }, [isAuthenticated, isLoading, pathname, logout]);

  return { isAuthenticated, isLoading };
}

// Helper function to check if user is logged in (for server-side or static checks)
export function isLoggedIn(): boolean {
  if (typeof window === 'undefined') return false;
  const token = Cookies.get('vrais_token');
  return !!token;
}

// Helper function to get current user
export function getCurrentUser(): User | null {
  if (typeof window === 'undefined') return null;
  const userStr = localStorage.getItem('vrais_user');
  if (!userStr) return null;
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
}

// Helper function to clear auth (logout without redirect)
export function clearAuth(): void {
  Cookies.remove('vrais_token');
  if (typeof window !== 'undefined') {
    localStorage.removeItem('vrais_user');
  }
}
