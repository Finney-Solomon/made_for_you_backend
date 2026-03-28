import { StatusCodes } from 'http-status-codes';

export const requireRoles = (...roles) => (req, _res, next) => {
  const hasRole = req.user?.roles?.some((role) => roles.includes(role));
  if (!hasRole) {
    const error = new Error('Forbidden');
    error.statusCode = StatusCodes.FORBIDDEN;
    return next(error);
  }
  next();
};
