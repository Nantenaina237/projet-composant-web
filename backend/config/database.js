// config/database.js
const { Sequelize } = require('sequelize');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

class DatabaseManager {
  constructor() {
    this.sequelize = null;
    this.isConnected = false;
    this.config = this.loadConfig();
    this.init();
  }

  loadConfig() {
    const requiredEnvVars = ['DB_NAME', 'DB_USER', 'DB_PASSWORD', 'DB_HOST'];
    const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);
    
    if (missingVars.length > 0) {
      throw new Error(`Variables d'environnement manquantes: ${missingVars.join(', ')}`);
    }

    return {
      database: process.env.DB_NAME,
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      host: process.env.DB_HOST,
      port: process.env.DB_PORT || 5432,
      dialect: process.env.DB_DIALECT || 'postgres',
      logging: process.env.NODE_ENV === 'development' ? 
        (msg) => console.log(`📦 ${msg}`) : false,
      pool: {
        max: parseInt(process.env.DB_POOL_MAX) || 10,
        min: parseInt(process.env.DB_POOL_MIN) || 0,
        acquire: parseInt(process.env.DB_POOL_ACQUIRE) || 30000,
        idle: parseInt(process.env.DB_POOL_IDLE) || 10000
      },
      dialectOptions: {
        connectTimeout: parseInt(process.env.DB_CONNECT_TIMEOUT) || 60000,
        ...(process.env.DB_SSL === 'true' && {
          ssl: {
            rejectUnauthorized: false
          }
        })
      },
      retry: {
        max: parseInt(process.env.DB_RETRY_MAX) || 3,
        timeout: parseInt(process.env.DB_RETRY_TIMEOUT) || 30000
      },
      sync: {
        force: process.env.DB_SYNC_FORCE === 'true',
        alter: process.env.DB_SYNC_ALTER === 'true'
      }
    };
  }

  init() {
    this.sequelize = new Sequelize(
      this.config.database,
      this.config.username,
      this.config.password,
      this.config
    );

    this.setupEventListeners();
  }

  setupEventListeners() {
    this.sequelize.addHook('afterConnect', () => {
      console.log('🔗 Connexion PostgreSQL établie');
      this.isConnected = true;
    });

    this.sequelize.addHook('afterDisconnect', () => {
      console.log('🔌 Connexion PostgreSQL fermée');
      this.isConnected = false;
    });
  }

  async testConnection(retries = 3) {
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        console.log(`🔄 Test de connexion (tentative ${attempt}/${retries})...`);
        await this.sequelize.authenticate();
        console.log('✅ Connexion PostgreSQL établie avec succès');
        this.isConnected = true;
        return true;
      } catch (error) {
        console.error(`❌ Tentative ${attempt} échouée:`, error.message);
        
        if (attempt === retries) {
          console.error('💥 Échec de toutes les tentatives de connexion');
          return false;
        }
        
        // Attendre avant de réessayer
        await new Promise(resolve => 
          setTimeout(resolve, Math.pow(2, attempt) * 1000)
        );
      }
    }
  }

  async createDatabaseIfNotExists() {
    try {
      const tempSequelize = new Sequelize(
        'postgres',
        this.config.username,
        this.config.password,
        {
          host: this.config.host,
          port: this.config.port,
          dialect: this.config.dialect,
          logging: false,
          dialectOptions: this.config.dialectOptions
        }
      );

      await tempSequelize.authenticate();
      
      const [databases] = await tempSequelize.query(
        `SELECT 1 FROM pg_database WHERE datname = $1`,
        { 
          bind: [this.config.database],
          type: tempSequelize.QueryTypes.SELECT 
        }
      );

      if (databases.length === 0) {
        console.log(`📦 Création de la base de données "${this.config.database}"...`);
        await tempSequelize.query(
          `CREATE DATABASE ${this.config.database} 
           ENCODING 'UTF8' 
           LC_COLLATE = 'en_US.UTF-8' 
           LC_CTYPE = 'en_US.UTF-8'`
        );
        console.log('✅ Base de données créée avec succès');
      } else {
        console.log(`✅ Base de données "${this.config.database}" existe déjà`);
      }

      await tempSequelize.close();
      return true;
    } catch (error) {
      console.error('❌ Erreur lors de la création de la base de données:', error.message);
      return false;
    }
  }

  async syncModels(options = {}) {
    const syncOptions = {
      force: options.force || this.config.sync.force,
      alter: options.alter || this.config.sync.alter
    };

    console.log(`🔄 Synchronisation des modèles (force: ${syncOptions.force}, alter: ${syncOptions.alter})...`);

    try {
      await this.sequelize.sync(syncOptions);
      console.log('✅ Modèles synchronisés avec succès');
      return true;
    } catch (error) {
      console.error('❌ Erreur lors de la synchronisation des modèles:', error.message);
      return false;
    }
  }

  async initializeDatabase(options = {}) {
    console.log('🚀 Initialisation de la base de données...');

    try {
      // Étape 1: Créer la base de données si elle n'existe pas
      if (options.createDatabase !== false) {
        const dbCreated = await this.createDatabaseIfNotExists();
        if (!dbCreated) {
          throw new Error('Impossible de créer la base de données');
        }
      }

      // Étape 2: Tester la connexion
      const connected = await this.testConnection();
      if (!connected) {
        throw new Error('Impossible de se connecter à la base de données');
      }

      // Étape 3: Synchroniser les modèles
      await this.syncModels(options);

      // Étape 4: Insérer les données initiales si demandé
      if (options.seedData) {
        await this.seedInitialData(options.seedOptions);
      }

      // Étape 5: Générer le script PGAdmin si demandé
      if (options.generateScript) {
        await this.generateDatabaseScripts();
      }

      console.log('🎉 Base de données initialisée avec succès!');
      return true;
    } catch (error) {
      console.error('💥 Échec de l\'initialisation de la base de données:', error.message);
      throw error;
    }
  }

  async seedInitialData(seedOptions = {}) {
    try {
      const { seeders } = require('../database/seeders');
      await seeders.run(seedOptions);
    } catch (error) {
      console.error('❌ Erreur lors du seeding des données:', error.message);
      if (seedOptions.throwOnError) {
        throw error;
      }
    }
  }

  async generateDatabaseScripts() {
    try {
      const scripts = await this.generateSchemaScript();
      const migrationScript = await this.generateMigrationScript();
      
      console.log('📄 Scripts de base de données générés avec succès');
      return { schema: scripts, migration: migrationScript };
    } catch (error) {
      console.error('❌ Erreur lors de la génération des scripts:', error.message);
      throw error;
    }
  }

  async generateSchemaScript() {
    const models = this.sequelize.models;
    let script = `-- SCRIPT SQL GÉNÉRÉ AUTOMATIQUEMENT\n`;
    script += `-- Base de données: ${this.config.database}\n`;
    script += `-- Généré le: ${new Date().toISOString()}\n\n`;

    // Générer les tables
    for (const [modelName, model] of Object.entries(models)) {
      const tableName = model.getTableName();
      const attributes = model.rawAttributes;
      
      script += `-- Table: ${tableName}\n`;
      script += `CREATE TABLE IF NOT EXISTS ${tableName} (\n`;
      
      const columns = [];
      for (const [attrName, attrConfig] of Object.entries(attributes)) {
        let columnDef = `    ${attrName} ${this.mapSequelizeTypeToSQL(attrConfig.type)}`;
        
        if (attrConfig.primaryKey) columnDef += ' PRIMARY KEY';
        if (attrConfig.autoIncrement) columnDef += ' AUTO_INCREMENT';
        if (attrConfig.allowNull === false) columnDef += ' NOT NULL';
        if (attrConfig.unique) columnDef += ' UNIQUE';
        if (attrConfig.defaultValue !== undefined) {
          columnDef += ` DEFAULT ${this.formatDefaultValue(attrConfig.defaultValue)}`;
        }
        
        columns.push(columnDef);
      }
      
      script += columns.join(',\n');
      script += '\n);\n\n';
    }

    // Générer les indexes et contraintes
    for (const [modelName, model] of Object.entries(models)) {
      const tableName = model.getTableName();
      const indexes = model.options.indexes || [];
      
      for (const index of indexes) {
        const indexName = index.name || `${tableName}_${index.fields.join('_')}_idx`;
        const unique = index.unique ? 'UNIQUE ' : '';
        script += `CREATE ${unique}INDEX IF NOT EXISTS ${indexName} ON ${tableName} (${index.fields.join(', ')});\n`;
      }
    }

    return this.saveScriptToFile(script, 'schema.sql');
  }

  async generateMigrationScript() {
    const script = `-- MIGRATION SCRIPT FOR ${this.config.database}\n` +
                   `-- Generated: ${new Date().toISOString()}\n\n` +
                   `-- Add your migration SQL here\n`;

    return this.saveScriptToFile(script, 'migration.sql');
  }

  mapSequelizeTypeToSQL(type) {
    const typeMap = {
      'INTEGER': 'INTEGER',
      'STRING': 'VARCHAR(255)',
      'TEXT': 'TEXT',
      'BOOLEAN': 'BOOLEAN',
      'DATE': 'TIMESTAMP',
      'FLOAT': 'FLOAT',
      'DECIMAL': 'DECIMAL'
    };

    const key = Object.keys(typeMap).find(k => 
      type.constructor.name.toUpperCase().includes(k)
    );
    
    return typeMap[key] || 'TEXT';
  }

  formatDefaultValue(value) {
    if (typeof value === 'string') {
      return `'${value}'`;
    }
    if (value instanceof Date) {
      return `'${value.toISOString()}'`;
    }
    if (typeof value === 'boolean') {
      return value ? 'TRUE' : 'FALSE';
    }
    return value;
  }

  saveScriptToFile(content, filename) {
    const scriptsDir = path.join(__dirname, '../database/scripts');
    if (!fs.existsSync(scriptsDir)) {
      fs.mkdirSync(scriptsDir, { recursive: true });
    }
    
    const filePath = path.join(scriptsDir, filename);
    fs.writeFileSync(filePath, content);
    console.log(`📄 Script généré: ${filePath}`);
    
    return filePath;
  }

  async getDatabaseInfo() {
    try {
      const [dbSize] = await this.sequelize.query(
        "SELECT pg_size_pretty(pg_database_size(current_database())) as size"
      );
      
      const [tableCount] = await this.sequelize.query(
        "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = 'public'"
      );
      
      return {
        database: this.config.database,
        size: dbSize[0]?.size,
        tableCount: tableCount[0]?.count,
        connected: this.isConnected,
        dialect: this.config.dialect,
        host: this.config.host
      };
    } catch (error) {
      console.error('Erreur lors de la récupération des infos de la base:', error.message);
      return null;
    }
  }

  async close() {
    if (this.sequelize) {
      await this.sequelize.close();
      console.log('🔌 Connexion PostgreSQL fermée');
      this.isConnected = false;
    }
  }

  // Méthode pour les transactions
  async transaction(callback) {
    const t = await this.sequelize.transaction();
    try {
      const result = await callback(t);
      await t.commit();
      return result;
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }
}

// Instance singleton
const databaseManager = new DatabaseManager();

// Exportations
module.exports = databaseManager.sequelize;
module.exports.databaseManager = databaseManager;
module.exports.sequelize = databaseManager.sequelize;
module.exports.DatabaseManager = DatabaseManager;