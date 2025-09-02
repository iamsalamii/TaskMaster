import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthStatus, AuthContextType } from '../types';
import { getStoredUser, setStoredUser, removeStoredUser, validateCredentials, addStoredUser } from '../utils/localStorage';
import { generateId } from '../utils/helpers';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<AuthStatus>('loading');

  useEffect(() => {
    // Check if user is already logged in
    const storedUser = getStoredUser();
    if (storedUser) {
      setUser(storedUser);
      setStatus('authenticated');
    } else {
      setStatus('unauthenticated');
    }
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    // Simulate API call with timeout
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const result = validateCredentials(email, password);
        
        if (result.valid && result.name) {
          const user: User = {
            id: generateId(),
            email,
            name: result.name
          };
          
          setUser(user);
          setStoredUser(user);
          setStatus('authenticated');
          resolve();
        } else {
          reject(new Error('Invalid email or password'));
        }
      }, 800); // Simulate network delay
    });
  };

  const register = async (name: string, email: string, password: string): Promise<void> => {
    // Simulate API call with timeout
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Check if email already exists
        const users = localStorage.getItem('users');
        const existingUsers = users ? JSON.parse(users) : {};
        
        if (existingUsers[email]) {
          reject(new Error('Email already in use'));
          return;
        }
        
        // Create new user
        addStoredUser(email, name, password);
        
        const user: User = {
          id: generateId(),
          email,
          name
        };
        
        setUser(user);
        setStoredUser(user);
        setStatus('authenticated');
        resolve();
      }, 800); // Simulate network delay
    });
  };

  const logout = (): void => {
    setUser(null);
    removeStoredUser();
    setStatus('unauthenticated');
  };

  return (
    <AuthContext.Provider value={{ user, status, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};