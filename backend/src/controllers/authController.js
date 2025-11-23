const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Organisation = require('../models/organisation');
const User = require('../models/user');
const Log = require('../models/log');

exports.register = async (req, res) => {
  try {
    const { orgName, adminName, email, password } = req.body;
    if (!orgName || !email || !password) return res.status(400).json({ message: 'Missing fields' });
    const org = await Organisation.create({ name: orgName });
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ organisation_id: org.id, email, password_hash: hash, name: adminName });
    const token = jwt.sign({ userId: user.id, orgId: org.id }, process.env.JWT_SECRET);
    await Log.create({ organisation_id: org.id, user_id: user.id, action: 'organisation_created', meta: { orgId: org.id } });
    return res.status(201).json({ token });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email }});
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ userId: user.id, orgId: user.organisation_id }, process.env.JWT_SECRET);
    await Log.create({ organisation_id: user.organisation_id, user_id: user.id, action: 'user_logged_in', meta: { userId: user.id } });
    return res.json({ token });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};
