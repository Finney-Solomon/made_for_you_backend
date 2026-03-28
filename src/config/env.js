import dotenv from 'dotenv';
dotenv.config();

export const env = {
  PORT: Number(process.env.PORT || 54321),
  NODE_ENV: process.env.NODE_ENV || 'development',
  MONGO_URI: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/madeforyou',
  JWT_SECRET: process.env.JWT_SECRET || 'replace-me',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '1h',
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'replace-me-refresh',
  JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || '30d',
  COOKIE_DOMAIN: process.env.COOKIE_DOMAIN || 'madeforyou.local',
  CORS_ORIGINS: (process.env.CORS_ORIGINS || '').split(',').filter(Boolean)
};
