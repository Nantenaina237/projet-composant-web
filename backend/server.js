// server.js
const express = require('express');
const cors = require('cors');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const jwt = require('jsonwebtoken');
const { databaseManager } = require('./config/database');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// =============================================
// MIDDLEWARES
// =============================================
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());

// =============================================
// CONFIGURATION PASSPORT GOOGLE OAUTH
// =============================================

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: "/auth/google/callback"
}, async (accessToken, refreshToken, profile, done) => {
  try {
    console.log('📨 Profile Google reçu:', profile.displayName);
    
    // SOLUTION TEMPORAIRE : Simuler un utilisateur sans base de données
    const user = {
      id: 1,
      google_id: profile.id,
      email: profile.emails[0].value,
      name: profile.displayName,
      avatar: profile.photos[0].value
    };
    
    console.log('✅ Utilisateur simulé créé:', user.email);
    return done(null, user);
    
  } catch (error) {
    console.error('❌ Erreur OAuth:', error);
    return done(error, null);
  }
}));

// =============================================
// ROUTES D'AUTHENTIFICATION
// =============================================

// Route de connexion Google
app.get('/auth/google',
  passport.authenticate('google', { 
    scope: ['profile', 'email'],
    prompt: 'select_account'
  })
);

// Callback Google OAuth
app.get('/auth/google/callback',
  passport.authenticate('google', { 
    session: false,
    failureRedirect: `${process.env.FRONTEND_URL}/login?error=auth_failed`
  }),
  (req, res) => {
    try {
      // Générer un token JWT
      const token = jwt.sign(
        { 
          userId: req.user.id, 
          email: req.user.email,
          name: req.user.name 
        },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );

      console.log('✅ Token généré pour:', req.user.email);
      console.log('🔑 Token:', token.substring(0, 50) + '...');
      
      // Rediriger vers le frontend avec le token
      res.redirect(`${process.env.FRONTEND_URL}/auth/success?token=${token}`);
    } catch (error) {
      console.error('❌ Erreur génération token:', error);
      res.redirect(`${process.env.FRONTEND_URL}/login?error=token_error`);
    }
  }
);

// Vérifier le token - VERSION CORRIGÉE
app.get('/auth/verify', async (req, res) => {
  try {
    // Récupérer le token de l'en-tête Authorization
    const authHeader = req.headers.authorization;
    console.log('🔍 Authorization header reçu:', authHeader);
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ 
        success: false,
        error: 'Token manquant ou format invalide' 
      });
    }

    const token = authHeader.replace('Bearer ', '');
    console.log('🔑 Token à vérifier:', token.substring(0, 50) + '...');

    // Vérifier le token JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('✅ Token décodé:', decoded);
    
    // SOLUTION TEMPORAIRE : Retourner l'utilisateur simulé
    // (car nous n'utilisons pas la base de données pour l'instant)
    const user = {
      id: decoded.userId,
      email: decoded.email,
      name: decoded.name,
      avatar: null
    };
    
    console.log('✅ Utilisateur retourné:', user.email);
    
    res.json({ 
      success: true,
      user: user 
    });
    
  } catch (error) {
    console.error('❌ Erreur vérification token:', error.message);
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ 
        success: false,
        error: 'Token invalide' 
      });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ 
        success: false,
        error: 'Token expiré' 
      });
    }
    
    res.status(500).json({ 
      success: false,
      error: 'Erreur serveur lors de la vérification' 
    });
  }
});

// Déconnexion
app.post('/auth/logout', (req, res) => {
  // Avec JWT, la déconnexion est gérée côté client
  res.json({ 
    success: true,
    message: 'Déconnexion réussie' 
  });
});

// =============================================
// ROUTES EXISTANTES (conservées)
// =============================================
app.use('/api/composants', require('./routes/composants'));
app.use('/api/codes', require('./routes/codes'));

// Route de santé de l'API
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'Component Library API',
    version: '1.0.0'
  });
});

// Statistiques de la bibliothèque
app.get('/api/stats', async (req, res) => {
  try {
    const { Composant, Code, Autre, CodeAutre } = require('./models');
    
    const totalComposants = await Composant.count();
    const totalCodes = await Code.count();
    const totalVariantes = await Autre.count();
    const totalCodesVariantes = await CodeAutre.count();
    
    res.json({
      success: true,
      data: {
        totalComposants,
        totalCodes,
        totalVariantes,
        totalCodesVariantes
      },
      message: '📊 Statistiques de la bibliothèque de composants'
    });
  } catch (error) {
    console.error('❌ Erreur stats:', error);
    res.status(500).json({ 
      success: false,
      error: 'Erreur lors de la récupération des statistiques' 
    });
  }
});

// Route racine - Documentation de l'API
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 API Component Library - Backend opérationnel',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    endpoints: {
      health: '/health',
      auth: {
        google: 'GET /auth/google',
        verify: 'GET /auth/verify',
        logout: 'POST /auth/logout'
      },
      composants: {
        list: 'GET /api/composants',
        details: 'GET /api/composants/:id',
        create: 'POST /api/composants',
        update: 'PUT /api/composants/:id',
        delete: 'DELETE /api/composants/:id'
      },
      codes: '/api/codes',
      stats: '/api/stats'
    },
    database: {
      status: databaseManager ? (databaseManager.isConnected ? 'connected' : 'disconnected') : 'non configuré'
    }
  });
});

// =============================================
// GESTION DES ERREURS
// =============================================

// Route non trouvée
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `Route non trouvée: ${req.method} ${req.originalUrl}`,
    suggestion: 'Consultez GET / pour la documentation de l\'API'
  });
});

// Gestionnaire d'erreurs global
app.use((error, req, res, next) => {
  console.error('💥 Erreur non gérée:', error);
  res.status(500).json({
    success: false,
    error: 'Erreur interne du serveur',
    message: process.env.NODE_ENV === 'development' ? error.message : 'Une erreur est survenue'
  });
});

// =============================================
// GESTION PROPRE DE L'ARRÊT
// =============================================

// Arrêt gracieux
async function gracefulShutdown() {
  console.log('\n🛑 Début de l\'arrêt gracieux du serveur...');
  
  try {
    if (databaseManager && typeof databaseManager.close === 'function') {
      await databaseManager.close();
      console.log('✅ Connexions fermées avec succès');
    }
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur lors de l\'arrêt:', error);
    process.exit(1);
  }
}

// Gestion des signaux d'arrêt
process.on('SIGINT', gracefulShutdown);
process.on('SIGTERM', gracefulShutdown);

// =============================================
// DÉMARRAGE DU SERVEUR
// =============================================

async function startServer() {
  try {
    console.log('🚀 Démarrage du serveur...');
    console.log('📁 Environnement:', process.env.NODE_ENV || 'development');
    console.log('🔐 Google OAuth:', process.env.GOOGLE_CLIENT_ID ? 'Configuré' : 'Non configuré');
    console.log('🔑 JWT Secret:', process.env.JWT_SECRET ? 'Configuré' : 'Non configuré');
    
    // Initialisation de la base de données (si disponible)
    if (databaseManager && typeof databaseManager.initializeDatabase === 'function') {
      await databaseManager.initializeDatabase();
    } else {
      console.log('ℹ️  Mode sans base de données activé (utilisateur simulé)');
    }
    
    // Démarrage du serveur HTTP
    app.listen(PORT, () => {
      console.log(`\n🎉 SERVEUR DÉMARRÉ AVEC SUCCÈS!`);
      console.log(`📍 Port: ${PORT}`);
      console.log(`🌐 URL: http://localhost:${PORT}`);
      console.log(`🔐 Authentification Google: ✅ ACTIVÉE`);
      console.log(`\n📋 POINTS DE TERMINAISON D'AUTHENTIFICATION:`);
      console.log(`   🔐  GET  /auth/google          - Connexion Google`);
      console.log(`   ✅  GET  /auth/verify          - Vérifier token`);
      console.log(`   🚪  POST /auth/logout         - Déconnexion`);
      console.log(`\n⚡ Le serveur est prêt à recevoir des requêtes!`);
    });
    
  } catch (error) {
    console.error('❌ ERREUR CRITIQUE LORS DU DÉMARRAGE:', error);
    console.error('💥 Stack:', error.stack);
    process.exit(1);
  }
}

// =============================================
// DÉMARRAGE EFFECTIF
// =============================================

// Vérification des variables d'environnement requises pour OAuth
const requiredOAuthEnvVars = ['GOOGLE_CLIENT_ID', 'GOOGLE_CLIENT_SECRET', 'JWT_SECRET'];
const missingOAuthEnvVars = requiredOAuthEnvVars.filter(envVar => !process.env[envVar]);

if (missingOAuthEnvVars.length > 0) {
  console.error('❌ Variables OAuth manquantes:', missingOAuthEnvVars.join(', '));
  console.error('💡 Assurez-vous d\'avoir configuré votre fichier .env avec:');
  console.error('   - GOOGLE_CLIENT_ID');
  console.error('   - GOOGLE_CLIENT_SECRET'); 
  console.error('   - JWT_SECRET');
  process.exit(1);
}

// Démarrage de l'application
startServer();

module.exports = app;