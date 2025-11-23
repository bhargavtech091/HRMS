const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const EmployeeTeam = sequelize.define('employee_team', {
  employee_id: { type: DataTypes.INTEGER },
  team_id: { type: DataTypes.INTEGER },
  assigned_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, { timestamps: false });
module.exports = EmployeeTeam;
