const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Verifies JWT and attaches a sanitized, populated user object to `req.user`.
// This reduces repeated DB lookups in downstream role checks.
const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization || req.headers['x-access-token'];
  const token = authHeader && authHeader.split && authHeader.split(' ')[1] ? authHeader.split(' ')[1] : authHeader;

  if (!token) {
    return res.status(401).json({ message: 'No token provided. Provide a Bearer token in the Authorization header.' });
  }

  if (!process.env.JWT_SECRET) {
    return res.status(500).json({ message: 'JWT secret not configured on server.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // decoded should contain { id, email } per auth controller
    if (!decoded || !decoded.id) {
      return res.status(401).json({ message: 'Invalid token payload.' });
    }

    // Populate the user with role to make role checks efficient
    const user = await User.findById(decoded.id).populate('role');
    if (!user) {
      return res.status(401).json({ message: 'User associated with token not found.' });
    }

    // Attach a sanitized user object (avoid sending password/hash)
    req.user = {
      id: user._id,
      email: user.email,
      role: user.role ? { id: user.role._id, name: user.role.name, permissions: user.role.permissions } : null,
    };

    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expired. Please authenticate again.' });
    }
    return res.status(401).json({ message: 'Invalid token.' });
  }
};

module.exports = authMiddleware;
