const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const Team = sequelize.define('team', {
  organisation_id: { type: DataTypes.INTEGER },
  name: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT }
}, { timestamps: true, createdAt: 'created_at', updatedAt: false });
module.exports = Team;
