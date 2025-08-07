const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Matiere = sequelize.define('Matiere', {
  nom: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

module.exports = Matiere;
