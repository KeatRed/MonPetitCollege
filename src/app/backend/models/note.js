const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Note = sequelize.define('Note', {
  valeur: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { min: 0, max: 20 }
  }
});

module.exports = Note;
