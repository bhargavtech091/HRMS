const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const Log = sequelize.define('log', {
  organisation_id: { type: DataTypes.INTEGER },
  user_id: { type: DataTypes.INTEGER },
  action: { type: DataTypes.STRING },
  meta: { type: DataTypes.JSONB }
}, { timestamps: true, createdAt: 'timestamp', updatedAt: false });
module.exports = Log;
