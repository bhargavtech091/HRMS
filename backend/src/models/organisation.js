const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const Organisation = sequelize.define('organisation', {
  name: { type: DataTypes.STRING, allowNull: false }
}, { timestamps: true, createdAt: 'created_at', updatedAt: false });
module.exports = Organisation;
