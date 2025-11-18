// server.js
const express = require('express');
const cors = require('cors');
const { databaseManager } = require('./config/database');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// =============================================
// MIDDLEWARES
// =============================================
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// =============================================
// ROUTES
// =============================================
app.use('/api/composants', require('./routes/composants'));
app.use('/api/codes', require('./routes/codes'));

// =============================================
// ROUTES STATIQUES
// =============================================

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
      status: databaseManager.isConnected ? 'connected' : 'disconnected',
      name: process.env.DB_NAME
    }
  });
});

// =============================================
// GESTION DES ERREURS
// =============================================

// Alternative si l'erreur persiste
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
    await databaseManager.close();
    console.log('✅ Connexions fermées avec succès');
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
    
    // Initialisation de la base de données
    await databaseManager.initializeDatabase();
    
    // Démarrage du serveur HTTP
    app.listen(PORT, () => {
      console.log(`\n🎉 SERVEUR DÉMARRÉ AVEC SUCCÈS!`);
      console.log(`📍 Port: ${PORT}`);
      console.log(`🌐 URL: http://localhost:${PORT}`);
      console.log(`🗄️  Base de données: ${process.env.DB_NAME}`);
      console.log(`\n📋 POINTS DE TERMINAISON DISPONIBLES:`);
      console.log(`   🔍  GET  /health              - Santé de l'API`);
      console.log(`   📄  GET  /                    - Documentation`);
      console.log(`   📊  GET  /api/stats           - Statistiques`);
      console.log(`   🧩  GET  /api/composants      - Liste des composants`);
      console.log(`   🔍  GET  /api/composants/:id  - Détails d'un composant`);
      console.log(`   ➕  POST /api/composants      - Créer un composant`);
      console.log(`   ✏️  PUT  /api/composants/:id  - Modifier un composant`);
      console.log(`   🗑️  DEL  /api/composants/:id  - Supprimer un composant`);
      console.log(`   💻  GET  /api/codes           - Codes des composants`);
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

// Vérification des variables d'environnement requises
const requiredEnvVars = ['DB_NAME', 'DB_USER', 'DB_PASSWORD', 'DB_HOST'];
const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar]);

if (missingEnvVars.length > 0) {
  console.error('❌ Variables d\'environnement manquantes:', missingEnvVars.join(', '));
  console.error('💡 Assurez-vous d\'avoir configuré votre fichier .env');
  process.exit(1);
}

// Démarrage de l'application
startServer();

module.exports = app; // Pour les tests