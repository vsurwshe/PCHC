import AdminUser from '../models/AdminUser.js';
import { hashPassword, comparePassword } from '../utils/password.js';
import { generateToken } from '../utils/jwt.js';
import { AppError } from '../utils/errorHandler.js';

const AuthController = {
  // Login admin user
  async login(req, res) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        throw new AppError('Username and password are required', 400);
      }

      const user = await AdminUser.findByUsername(username);

      if (!user) {
        throw new AppError('Invalid username or password', 401);
      }

      const isPasswordValid = await comparePassword(password, user.password);

      if (!isPasswordValid) {
        throw new AppError('Invalid username or password', 401);
      }

      const token = generateToken(user.id, user.username);

      res.json({
        success: true,
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          username: user.username
        }
      });
    } catch (error) {
      const statusCode = error.statusCode || 500;
      res.status(statusCode).json({
        success: false,
        error: error.message
      });
    }
  },

  // Register new admin user (for initial setup only)
  async register(req, res) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        throw new AppError('Username and password are required', 400);
      }

      if (password.length < 6) {
        throw new AppError('Password must be at least 6 characters', 400);
      }

      const existingUser = await AdminUser.findByUsername(username);

      if (existingUser) {
        throw new AppError('Username already exists', 409);
      }

      const hashedPassword = await hashPassword(password);
      const userId = await AdminUser.create(username, hashedPassword);

      const token = generateToken(userId, username);

      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        token,
        user: {
          id: userId,
          username
        }
      });
    } catch (error) {
      const statusCode = error.statusCode || 500;
      res.status(statusCode).json({
        success: false,
        error: error.message
      });
    }
  }
};

export default AuthController;
