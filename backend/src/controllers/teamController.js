const Team = require('../models/team');
const EmployeeTeam = require('../models/employeeTeam');
const Employee = require('../models/employee');
const Log = require('../models/log');

exports.list = async (req, res) => {
  const teams = await Team.findAll({ where: { organisation_id: req.user.orgId }});
  res.json(teams);
};

exports.create = async (req, res) => {
  const { name, description } = req.body;
  const team = await Team.create({ name, description, organisation_id: req.user.orgId });
  await Log.create({ organisation_id: req.user.orgId, user_id: req.user.userId, action: 'team_created', meta: { teamId: team.id }});
  res.status(201).json(team);
};

exports.assign = async (req, res) => {
  const teamId = parseInt(req.params.teamId,10);
  const { employeeId, employeeIds } = req.body;
  const ids = employeeIds || (employeeId ? [employeeId] : []);
  const results = [];
  for (const id of ids) {
    // ensure employee belongs to org
    const emp = await Employee.findOne({ where: { id, organisation_id: req.user.orgId }});
    if (!emp) continue;
    const row = await EmployeeTeam.create({ employee_id: id, team_id: teamId });
    results.push(row);
    await Log.create({ organisation_id: req.user.orgId, user_id: req.user.userId, action: 'employee_assigned_to_team', meta: { employeeId: id, teamId }});
  }
  res.json({ assigned: results.length });
};

exports.unassign = async (req, res) => {
  const teamId = parseInt(req.params.teamId,10);
  const { employeeId } = req.body;
  if (!employeeId) return res.status(400).json({ message: 'employeeId required' });
  await EmployeeTeam.destroy({ where: { employee_id: employeeId, team_id: teamId }});
  await Log.create({ organisation_id: req.user.orgId, user_id: req.user.userId, action: 'employee_unassigned_from_team', meta: { employeeId, teamId }});
  res.json({ message: 'unassigned' });
};
