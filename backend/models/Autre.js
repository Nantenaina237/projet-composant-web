const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Autre = sequelize.define('Autre', {
  IdAutre: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  Titreautre: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  Descriptionautre: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  IdComposant: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'composants',
      key: 'IdComposant'
    }
  }
}, {
  tableName: 'autres',
  timestamps: false
});

module.exports = Autre;