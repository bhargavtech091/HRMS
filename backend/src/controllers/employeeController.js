const Employee = require('../models/employee');
const Log = require('../models/log');

exports.list = async (req, res) => {
  const employees = await Employee.findAll({ where: { organisation_id: req.user.orgId }});
  res.json(employees);
};

exports.create = async (req, res) => {
  const { first_name, last_name, email, phone } = req.body;
  const emp = await Employee.create({ first_name, last_name, email, phone, organisation_id: req.user.orgId });
  await Log.create({ organisation_id: req.user.orgId, user_id: req.user.userId, action: 'employee_created', meta: { employeeId: emp.id }});
  res.status(201).json(emp);
};

exports.get = async (req, res) => {
  const emp = await Employee.findOne({ where: { id: req.params.id, organisation_id: req.user.orgId }});
  if (!emp) return res.status(404).json({ message: 'Not found' });
  res.json(emp);
};

exports.update = async (req, res) => {
  const emp = await Employee.findOne({ where: { id: req.params.id, organisation_id: req.user.orgId }});
  if (!emp) return res.status(404).json({ message: 'Not found' });
  await emp.update(req.body);
  await Log.create({ organisation_id: req.user.orgId, user_id: req.user.userId, action: 'employee_updated', meta: { employeeId: emp.id }});
  res.json(emp);
};

exports.remove = async (req, res) => {
  const emp = await Employee.findOne({ where: { id: req.params.id, organisation_id: req.user.orgId }});
  if (!emp) return res.status(404).json({ message: 'Not found' });
  await emp.destroy();
  await Log.create({ organisation_id: req.user.orgId, user_id: req.user.userId, action: 'employee_deleted', meta: { employeeId: emp.id }});
  res.json({ message: 'Deleted' });
};
