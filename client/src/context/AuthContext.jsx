import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/client';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const onUnauthorized = () => { setUser(null); setLoading(false); };
    window.addEventListener('prepportal:unauthorized', onUnauthorized);
    if (localStorage.getItem('prepportal-token')) api.get('/auth/me').then(({ data }) => setUser(data.user)).catch(() => localStorage.removeItem('prepportal-token')).finally(() => setLoading(false));
    else setLoading(false);
    return () => window.removeEventListener('prepportal:unauthorized', onUnauthorized);
  }, []);
  const login = async (credentials) => { const { data } = await api.post('/auth/login', credentials); localStorage.setItem('prepportal-token', data.token); setUser(data.user); return data.user; };
  const register = async (details) => { const { data } = await api.post('/auth/register', details); localStorage.setItem('prepportal-token', data.token); setUser(data.user); return data.user; };
  const logout = () => { localStorage.removeItem('prepportal-token'); setUser(null); };
  const updateUser = (next) => setUser(next);
  return <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
