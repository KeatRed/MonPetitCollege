const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Classe = sequelize.define('Classe', {
  nom: DataTypes.STRING
});

module.exports = Classe;
