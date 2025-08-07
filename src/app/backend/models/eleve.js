const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Eleve = sequelize.define('Eleve', {
  nom: DataTypes.STRING,
  prenom: DataTypes.STRING,
  genre: DataTypes.STRING
});

module.exports = Eleve;
