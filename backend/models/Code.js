const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Code = sequelize.define('Code', {
  IdCode: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  language: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  Code: {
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
  tableName: 'codes',
  timestamps: false
});

module.exports = Code;