const User = require('../models/User');

const roleMiddleware = (...allowedRoles) => {
  return async (req, res, next) => {
    try {
      // If auth middleware already populated req.user.role, use it to avoid an extra DB call
      if (req.user && req.user.role && req.user.role.name) {
        if (!allowedRoles.includes(req.user.role.name)) {
          return res.status(403).json({ message: 'Access denied' });
        }
        return next();
      }

      // Fallback: load user from DB and populate role
      const user = await User.findById(req.user.id).populate('role');
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      if (!user.role || !allowedRoles.includes(user.role.name)) {
        return res.status(403).json({ message: 'Access denied' });
      }

      next();
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };
};

module.exports = roleMiddleware;
