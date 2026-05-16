import React, { createContext, useContext, useState, ReactNode } from 'react';
import { UserDocument } from '../types';
import { AuthService, UserService } from '../services';

interface AuthContextType {
  isAuthenticated: boolean;
  user: UserDocument | null;
  isLoading: boolean;
  login: (phone: string, otp: string) => Promise<boolean>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<UserDocument | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = async (phone: string, otp: string) => {
    setIsLoading(true);
    try {
      await AuthService.login(phone);
      const success = await AuthService.verifyOTP(otp);
      if (success) {
        setIsAuthenticated(true);
        const profile = await UserService.getProfile('user_123');
        setUser(profile);
        return true;
      }
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await AuthService.logout();
      setIsAuthenticated(false);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
