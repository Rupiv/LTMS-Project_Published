import React, { createContext, useState, useEffect, useCallback, ReactNode } from 'react';
import Cookies from 'js-cookie';
import { authService } from '../services';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: string;
  profileImage?: string;
  kycStatus?: string;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: any) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check if user is logged in on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = Cookies.get('token');
      if (token) {
        try {
          // BYPASS MODE: Use mock check for development
          if (token.startsWith('mock_token_')) {
            // Mock user already exists, just restore from existing state
            setIsAuthenticated(true);
          } else {
            // Try real API if using real token
            const response = await authService.getProfile();
            setUser(response.data.user);
            setIsAuthenticated(true);
          }
        } catch (error) {
          Cookies.remove('token');
          setIsAuthenticated(false);
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    try {
      // BYPASS MODE: Use mock data for development (until MySQL is set up)
      const mockToken = 'mock_token_' + Date.now();
      const mockUser: User = {
        id: 'mock_user_1',
        firstName: email.split('@')[0],
        lastName: 'User',
        email: email,
        role: 'admin', // Default role for testing
        profileImage: undefined,
      };
      
      Cookies.set('token', mockToken, { expires: 7 });
      setUser(mockUser);
      setIsAuthenticated(true);
      return { success: true };
      
      // UNCOMMENT BELOW when MySQL is ready
      /*
      const response = await authService.login({ email, password });
      const { token, user } = response.data;
      Cookies.set('token', token, { expires: 7 });
      setUser(user);
      setIsAuthenticated(true);
      return { success: true };
      */
    } catch (error: any) {
      return { success: false, error: error.response?.data?.message || 'Login failed' };
    }
  }, []);

  const register = useCallback(async (data: any) => {
    try {
      // BYPASS MODE: Use mock data for development (until MySQL is set up)
      const mockToken = 'mock_token_' + Date.now();
      const mockUser: User = {
        id: 'mock_user_' + Date.now(),
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        role: data.role || 'participant',
        profileImage: undefined,
      };
      
      Cookies.set('token', mockToken, { expires: 7 });
      setUser(mockUser);
      setIsAuthenticated(true);
      return { success: true };
      
      // UNCOMMENT BELOW when MySQL is ready
      /*
      const response = await authService.register(data);
      const { token, user } = response.data;
      Cookies.set('token', token, { expires: 7 });
      setUser(user);
      setIsAuthenticated(true);
      return { success: true };
      */
    } catch (error: any) {
      return { success: false, error: error.response?.data?.message || 'Registration failed' };
    }
  }, []);

  const logout = useCallback(() => {
    Cookies.remove('token');
    setUser(null);
    setIsAuthenticated(false);
    authService.logout();
  }, []);

  const value: AuthContextType = {
    user,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = React.useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
