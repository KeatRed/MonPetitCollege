const { Sequelize } = require('sequelize');
// Configuration de la base de données
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',
  logging: false
});

module.exports = sequelize;