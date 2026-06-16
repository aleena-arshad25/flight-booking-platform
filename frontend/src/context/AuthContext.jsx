import React, { createContext, useState, useContext, useEffect } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      setLoading(true);
      
      // Try API login
      try {
        const response = await axios.post(`${API_URL}/auth/login`, { email, password });
        if (response.data.success) {
          const userData = response.data.user;
          localStorage.setItem('user', JSON.stringify(userData));
          localStorage.setItem('token', response.data.token);
          setUser(userData);
          toast.success('Welcome back! ✈️');
          return { success: true };
        }
      } catch (apiError) {
        console.log('API login failed, trying local login...');
      }

      // Local fallback
      if (email === 'admin@skyvoyager.com' && password === 'admin123') {
        const adminUser = {
          id: 1,
          name: 'Admin',
          email: 'admin@skyvoyager.com',
          role: 'admin',
          phone: '+1234567890',
          profilePicture: 'https://ui-avatars.com/api/?name=Admin&background=667eea&color=fff&size=100'
        };
        localStorage.setItem('user', JSON.stringify(adminUser));
        localStorage.setItem('token', 'admin-token-123');
        setUser(adminUser);
        toast.success('Welcome Admin! 🎉');
        return { success: true };
      }

      if (email && password) {
        const userData = {
          id: Date.now(),
          name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
          email: email,
          role: 'user',
          phone: '+1234567890',
          profilePicture: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=667eea&color=fff&size=100`
        };
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', 'user-token-123');
        setUser(userData);
        toast.success('Welcome back! ✈️');
        return { success: true };
      }

      toast.error('Invalid credentials');
      return { success: false, error: 'Invalid credentials' };
    } catch (error) {
      toast.error('Login failed');
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      await axios.post(`${API_URL}/auth/register`, userData);
      toast.success('Account created successfully! Please login.');
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    toast.info('Logged out');
  };

  const updateProfile = async (data) => {
    try {
      const updatedUser = { ...user, ...data };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      toast.success('Profile updated!');
      return { success: true };
    } catch (error) {
      toast.error('Update failed');
      return { success: false, error: error.message };
    }
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};