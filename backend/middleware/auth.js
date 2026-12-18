const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async function(req, res, next) {
  const token = req.header('x-auth-token') || 
                (req.header('Authorization') && req.header('Authorization').startsWith('Bearer ') ? req.header('Authorization').split(' ')[1] : null);

  if (!token) {
    return res.status(401).json({ success: false, message: 'No token, authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fitness-tracker-secret-key-2024');
    req.user = { id: decoded.userId || decoded.id || decoded.user?.id };
    next();
  } catch (err) {
    res.status(401).json({ success: false, message: 'Token is not valid' });
  }
};

const authorize = (...roles) => {
  return async (req, res, next) => {
    try {
      const user = await User.findById(req.user.id);
      
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }
      
      if (!roles.includes(user.role)) {
        return res.status(403).json({ 
          success: false, 
          message: `User role '${user.role}' is not authorized to access this route` 
        });
      }
      
      req.user = user;
      next();
    } catch (error) {
      res.status(500).json({ success: false, message: 'Authorization error' });
    }
  };
};

module.exports = { protect, authorize };