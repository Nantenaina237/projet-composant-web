const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');

console.log('🚀 Démarrage automatique du projet Component Library...');

const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
  console.log('📝 Création du fichier .env...');
  fs.writeFileSync(envPath, `DB_NAME=component_library
DB_USER=component_user
DB_PASSWORD=Tempus*24
DB_HOST=localhost
DB_PORT=5433
PORT=5000
NODE_ENV=development
`);
}

const nodeModulesPath = path.join(__dirname, 'node_modules');
if (!fs.existsSync(nodeModulesPath)) {
  console.log('📦 Installation des dépendances...');
  exec('npm install', (error, stdout, stderr) => {
    if (error) {
      console.error('❌ Erreur installation:', error);
      return;
    }
    console.log('✅ Dépendances installées');
    startServer();
  });
} else {
  startServer();
}

function startServer() {
  console.log('🔥 Démarrage du serveur...');
  exec('node server.js', (error, stdout, stderr) => {
    if (error) {
      console.error('❌ Erreur démarrage:', error);
      return;
    }
    console.log(stdout);
  });
}