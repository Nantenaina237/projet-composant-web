const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Composant = sequelize.define('Composant', {
  IdComposant: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  Category: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  Titre: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  Nom: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  Description: {
    type: DataTypes.TEXT,
    allowNull: false
  }
}, {
  tableName: 'composants',
  timestamps: false
});

module.exports = Composant;