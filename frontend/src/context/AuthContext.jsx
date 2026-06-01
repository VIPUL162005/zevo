import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('zevo_user');
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch {}
    }
    setLoading(false);
  }, []);

  const login = (userData) => {
    const payload = {
      id: userData.id || 'u_001',
      name: userData.name || userData.email.split('@')[0],
      email: userData.email,
      avatar: userData.avatar || null,
      token: 'mock_jwt_' + Date.now(),
    };
    setUser(payload);
    localStorage.setItem('zevo_user', JSON.stringify(payload));
    return payload;
  };

  const register = (userData) => {
    return login(userData);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('zevo_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
