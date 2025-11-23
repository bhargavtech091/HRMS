const Log = require('../models/log');

exports.list = async (req, res) => {
  const { userId, action, from, to, page=1, pageSize=50 } = req.query;
  const where = { organisation_id: req.user.orgId };
  if (userId) where.user_id = userId;
  if (action) where.action = action;
  // basic date filter (expects ISO strings)
  if (from || to) where.timestamp = {};
  if (from) where.timestamp['$gte'] = new Date(from);
  if (to) where.timestamp['$lte'] = new Date(to);
  const logs = await Log.findAll({ where, order: [['timestamp','DESC']], limit: parseInt(pageSize,10), offset: (page-1)*pageSize });
  res.json(logs);
};
