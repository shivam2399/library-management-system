const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('library_db', 'root', 'SDbuilds@2399', {
  host: 'localhost',
  dialect: 'mysql'
});

module.exports = sequelize;
