import { createContext, useContext, useEffect, useState } from 'react';
import api from '../lib/api.js';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const token = localStorage.getItem('meridian_token');
    if (!token) { setReady(true); return; }
    api.get('/auth/me').then(({ data }) => setUser(data.user)).catch(() => { localStorage.removeItem('meridian_token'); setUser(null); }).finally(() => setReady(true));
  }, []);
  const acceptSession = (data) => { localStorage.setItem('meridian_token', data.token); setUser(data.user); };
  const signOut = () => { localStorage.removeItem('meridian_token'); setUser(null); };
  return <AuthContext.Provider value={{ user, ready, acceptSession, signOut }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
