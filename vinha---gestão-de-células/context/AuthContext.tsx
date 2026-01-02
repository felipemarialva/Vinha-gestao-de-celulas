
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  login: (role: UserRole) => void;
  logout: () => void;
  isAdmin: boolean;
  isLeader: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (role: UserRole) => {
    setUser({
      id: '1',
      name: 'Usuário Teste',
      email: 'teste@vinha.com',
      role: role
    });
  };

  const logout = () => setUser(null);

  const isAdmin = user?.role === UserRole.ADMIN;
  const isLeader = user?.role === UserRole.LEADER || isAdmin;

  return (
    <AuthContext.Provider value={{ user, login, logout, isAdmin, isLeader }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
