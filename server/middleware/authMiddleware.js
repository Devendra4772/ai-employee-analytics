const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  // Get token from header
  const token = req.header('Authorization');

  // Check if not token
  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  // Verify token
  try {
    // We expect token to come as 'Bearer <token>'
    const tokenParts = token.split(' ');
    const tokenString = tokenParts.length > 1 ? tokenParts[1] : token;
    
    const decoded = jwt.verify(tokenString, process.env.JWT_SECRET || 'secret123');
    req.user = decoded; // Attach user payload to request
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};
