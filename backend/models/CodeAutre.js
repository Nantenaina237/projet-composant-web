const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const CodeAutre = sequelize.define('CodeAutre', {
  IdCodeautre: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  Language: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  Code: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  IdAutre: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'autres',
      key: 'IdAutre'
    }
  }
}, {
  tableName: 'codeautres',
  timestamps: false
});

module.exports = CodeAutre;