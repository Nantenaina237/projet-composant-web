import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const AuthSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get('token');
    const error = searchParams.get('error');
    
    console.log('🔑 Token reçu:', token);
    console.log('📍 URL complète:', window.location.href);

    if (error) {
      console.error('Erreur d\'authentification:', error);
      navigate('/login?error=auth_failed');
      return;
    }
    
    if (token) {
      // Stocker le token dans le localStorage
      localStorage.setItem('auth_token', token);
      console.log('✅ Token stocké avec succès');
      
      // Rediriger vers la page d'accueil après un délai
      setTimeout(() => {
        navigate('/index');
      }, 2000);
    } else {
      navigate('/login');
    }
  }, [searchParams, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50">
      <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md w-full mx-4">
        <div className="flex justify-center mb-4">
          <CheckCircle className="h-16 w-16 text-green-500" />
        </div>
        
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Connexion Réussie!
        </h2>
        
        <p className="text-gray-600 mb-6">
          Vous êtes maintenant connecté avec votre compte Google.
        </p>
        
        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
        
        <p className="text-sm text-gray-500 mt-4">
          Redirection en cours...
        </p>
      </div>
    </div>
  );
};

export default AuthSuccess;