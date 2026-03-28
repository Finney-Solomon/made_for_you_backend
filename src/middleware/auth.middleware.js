import { StatusCodes } from 'http-status-codes';
import { verifyToken } from '../common/utils/jwt.js';
import { cookieName } from '../config/cookie.js';
import User from '../models/User.js';

export const requireAuth = async (req, _res, next) => {
  try {
    const token = req.cookies[cookieName];
    if (!token) {
      const error = new Error('Authentication required');
      error.statusCode = StatusCodes.UNAUTHORIZED;
      throw error;
    }
    const decoded = verifyToken(token);
    const user = await User.findById(decoded.userId).select('-passwordHash');
    if (!user) {
      const error = new Error('User not found');
      error.statusCode = StatusCodes.UNAUTHORIZED;
      throw error;
    }
    req.user = user;
    next();
  } catch (error) {
    error.statusCode = error.statusCode || StatusCodes.UNAUTHORIZED;
    next(error);
  }
};
