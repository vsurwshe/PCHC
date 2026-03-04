import { verifyToken } from '../utils/jwt.js';
import { AppError } from '../utils/errorHandler.js';

// Middleware to verify JWT token
function authenticateToken(req, res, next) {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      throw new AppError('No token provided', 401);
    }

    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      error: error.message || 'Unauthorized'
    });
  }
}

export { authenticateToken };
