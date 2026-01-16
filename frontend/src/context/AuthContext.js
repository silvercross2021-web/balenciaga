import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('balenciaga_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = (email, password) => {
    // Mock login - in real app, this would call API
    const mockUser = {
      id: 1,
      email: email,
      name: 'John Doe',
      addresses: [
        {
          id: 1,
          name: 'Home',
          street: '123 Fashion Avenue',
          city: 'Paris',
          country: 'France',
          postalCode: '75001',
          phone: '+33 1 23 45 67 89',
          isDefault: true
        }
      ]
    };
    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem('balenciaga_user', JSON.stringify(mockUser));
    return true;
  };

  const register = (name, email, password) => {
    // Mock registration
    const mockUser = {
      id: Date.now(),
      email: email,
      name: name,
      addresses: []
    };
    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem('balenciaga_user', JSON.stringify(mockUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('balenciaga_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
