import bcrypt from 'bcryptjs';
import User from '../../models/User.js';
import { AppError } from '../../common/errors/AppError.js';
import { signToken, signRefreshToken } from '../../common/utils/jwt.js';

export const signup = async ({ name, email, password }) => {
  const existing = await User.findOne({ email });
  if (existing) throw new AppError('Email already registered', 409);

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, passwordHash, roles: ['customer'] });
  const token = signToken({ userId: user._id, roles: user.roles });
  const refreshToken = signRefreshToken({ userId: user._id, roles: user.roles });
  
  user.refreshToken = refreshToken;
  await user.save({ validateBeforeSave: false });

  return { user, token, refreshToken };
};

export const login = async ({ email, password }) => {
  const user = await User.findOne({ email }).select('+passwordHash');
  if (!user) throw new AppError('Invalid credentials', 401);

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) throw new AppError('Invalid credentials', 401);

  const token = signToken({ userId: user._id, roles: user.roles });
  const refreshToken = signRefreshToken({ userId: user._id, roles: user.roles });
  
  user.refreshToken = refreshToken;
  await user.save({ validateBeforeSave: false });

  return { user, token, refreshToken };
};
