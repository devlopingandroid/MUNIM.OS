import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('munimos_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const userData = {
      name: email.split('@')[0],
      email: email,
      company: 'Enterprise Corp',
    };
    setUser(userData);
    localStorage.setItem('munimos_user', JSON.stringify(userData));
    return true;
  };

  const signup = (name, company, email, password) => {
    const userData = { name, company, email };
    setUser(userData);
    localStorage.setItem('munimos_user', JSON.stringify(userData));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('munimos_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
