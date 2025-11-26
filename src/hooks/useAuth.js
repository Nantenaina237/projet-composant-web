import { useState, useEffect } from 'react';
import axios from 'axios';

const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = 'http://localhost:5000';

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('auth_token');
    console.log('🔍 CheckAuth - Token trouvé:', !!token);

    if (!token) {
      setLoading(false);
      return;
    }

    try {
    console.log('🔄 Vérification du token...');
      const response = await axios.get(`${API_URL}/auth/verify`, {
        headers: { 
          Authorization: `Bearer ${token}` 
        }
      });
      console.log('✅ Token valide, utilisateur:', response.data.user);
      
      if (response.data.success) {
        setUser(response.data.user);
      } else {
        localStorage.removeItem('auth_token');
      }
    } catch (err) {
      console.error('Erreur vérification auth:', err);
      localStorage.removeItem('auth_token');
      setError('Session expirée');
    } finally {
      setLoading(false);
    }
  };

  const loginWithGoogle = () => {
    window.location.href = `${API_URL}/auth/google`;
  };

  const logout = async () => {
    try {
      await axios.post(`${API_URL}/auth/logout`);
    } catch (err) {
      console.error('Erreur déconnexion:', err);
    } finally {
      localStorage.removeItem('auth_token');
      setUser(null);
      setError(null);
    }
  };

  const getAuthToken = () => {
    return localStorage.getItem('auth_token');
  };

  return {
    user,
    loading,
    error,
    loginWithGoogle,
    logout,
    getAuthToken,
    isAuthenticated: !!user
  };
};

export default useAuth;