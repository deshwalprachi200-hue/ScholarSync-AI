import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI, profileAPI } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('scholarsync_user');
    const token = localStorage.getItem('scholarsync_token');
    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
      fetchUserProfile();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUserProfile = async () => {
    try {
      const res = await profileAPI.getProfile();
      setProfile(res.data);
    } catch (err) {
      console.error('Failed to fetch profile', err);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const res = await authAPI.login({ email, password });
    const { access_token, user_id, full_name, role } = res.data;
    const userData = { id: user_id, email, full_name, role };

    localStorage.setItem('scholarsync_token', access_token);
    localStorage.setItem('scholarsync_user', JSON.stringify(userData));
    
    setUser(userData);
    await fetchUserProfile();
    return userData;
  };

  const register = async (email, password, full_name) => {
    const res = await authAPI.register({ email, password, full_name });
    const { access_token, user_id, role } = res.data;
    const userData = { id: user_id, email, full_name, role };

    localStorage.setItem('scholarsync_token', access_token);
    localStorage.setItem('scholarsync_user', JSON.stringify(userData));

    setUser(userData);
    await fetchUserProfile();
    return userData;
  };

  const logout = () => {
    localStorage.removeItem('scholarsync_token');
    localStorage.removeItem('scholarsync_user');
    setUser(null);
    setProfile(null);
  };

  return (
    <AuthContext.Provider value={{ user, profile, setProfile, login, register, logout, loading, refreshProfile: fetchUserProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
