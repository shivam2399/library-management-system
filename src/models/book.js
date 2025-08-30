const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Book = sequelize.define('Book', {
  name: { type: DataTypes.STRING, allowNull: false },
  author: { type: DataTypes.STRING, allowNull: false },
  takenAt: { type: DataTypes.DATE, allowNull: false },
  returnedAt: { type: DataTypes.DATE, allowNull: true }
}, {
  timestamps: true
});

module.exports = Book;
