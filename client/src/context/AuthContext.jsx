import { createContext, useState, useEffect, useContext } from 'react';
import { loginUser, registerUser, getProfile } from '../api/authApi';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on mount
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const profile = await getProfile();
          if (profile && profile.success) {
            setUser(profile.data);
          } else {
            localStorage.removeItem('token');
          }
        } catch (error) {
          console.error('Session verification failed', error);
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    try {
      setLoading(true);
      const res = await loginUser({ email, password });
      if (res && res.success) {
        localStorage.setItem('token', res.data.token);
        setUser(res.data);
        return { success: true };
      }
      return { success: false, message: 'Invalid response format' };
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed. Please check your credentials.',
      };
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password) => {
    try {
      setLoading(true);
      const res = await registerUser({ name, email, password });
      if (res && res.success) {
        localStorage.setItem('token', res.data.token);
        setUser(res.data);
        return { success: true };
      }
      return { success: false, message: 'Invalid response format' };
    } catch (error) {
      console.error('Registration error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Registration failed. Please try again.',
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
