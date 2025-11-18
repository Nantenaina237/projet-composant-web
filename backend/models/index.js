const sequelize = require('../config/database');
const Composant = require('./Composant');
const Code = require('./Code');
const Autre = require('./Autre');
const CodeAutre = require('./CodeAutre');

Composant.hasMany(Code, { foreignKey: 'IdComposant', as: 'codes' });
Code.belongsTo(Composant, { foreignKey: 'IdComposant', as: 'composant' });

Composant.hasMany(Autre, { foreignKey: 'IdComposant', as: 'autres' });
Autre.belongsTo(Composant, { foreignKey: 'IdComposant', as: 'composant' });

Autre.hasMany(CodeAutre, { foreignKey: 'IdAutre', as: 'codes' });
CodeAutre.belongsTo(Autre, { foreignKey: 'IdAutre', as: 'autre' });

module.exports = {
  sequelize,
  Composant,
  Code,
  Autre,
  CodeAutre
};