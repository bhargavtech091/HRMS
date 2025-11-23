const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const Organisation = require('./organisation');
const User = sequelize.define('user', {
  organisation_id: { type: DataTypes.INTEGER },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password_hash: { type: DataTypes.STRING, allowNull: false },
  name: { type: DataTypes.STRING }
}, { timestamps: true, createdAt: 'created_at', updatedAt: false });
User.belongsTo(Organisation, { foreignKey: 'organisation_id' });
module.exports = User;
