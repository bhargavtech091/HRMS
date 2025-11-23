const jwt = require('jsonwebtoken');
module.exports = async (req, res, next) => {
  try {
    const auth = req.headers.authorization || '';
    const token = auth.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'No token' });
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { userId: payload.userId, orgId: payload.orgId };
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};
