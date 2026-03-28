import { asyncHandler } from '../../common/utils/asyncHandler.js';
import { signup, login } from './auth.service.js';
import { cookieName, cookieOptions } from '../../config/cookie.js';

export const signupController = asyncHandler(async (req, res) => {
  const { user, token, refreshToken } = await signup(req.validated.body);
  res.cookie(cookieName, token, cookieOptions);
  res.cookie('refreshToken', refreshToken, { ...cookieOptions, maxAge: 30 * 24 * 60 * 60 * 1000 });
  res.status(201).json({
    success: true,
    message: 'Account created',
    data: { 
      token,
      refreshToken,
      user: { _id: user._id, name: user.name, email: user.email, roles: user.roles } 
    }
  });
});

export const loginController = asyncHandler(async (req, res) => {
  const { user, token, refreshToken } = await login(req.validated.body);
  res.cookie(cookieName, token, cookieOptions);
  res.cookie('refreshToken', refreshToken, { ...cookieOptions, maxAge: 30 * 24 * 60 * 60 * 1000 });
  res.json({
    success: true,
    message: 'Logged in successfully',
    data: { 
      token,
      refreshToken,
      user: { _id: user._id, name: user.name, email: user.email, roles: user.roles } 
    }
  });
});

export const logoutController = asyncHandler(async (_req, res) => {
  res.clearCookie(cookieName, { ...cookieOptions, maxAge: 0 });
  res.clearCookie('refreshToken', { ...cookieOptions, maxAge: 0 });
  res.json({ success: true, message: 'Logged out' });
});

export const sessionController = asyncHandler(async (req, res) => {
  res.json({ success: true, data: { user: req.user } });
});
