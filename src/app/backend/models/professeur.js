const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Professeur = sequelize.define('Professeur', {
  nom: DataTypes.STRING,
  prenom: DataTypes.STRING,
  genre: DataTypes.STRING
});

module.exports = Professeur;
