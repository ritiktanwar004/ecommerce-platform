// backend/middleware/adminAuth.js
const auth = require('./auth');

const adminAuth = [auth, (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admin required.' });
  }
  next();
}];

module.exports = adminAuth;