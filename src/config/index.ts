import 'dotenv/config';

const _config = {
  PORT: process.env.PORT || 3000,
  FRONTEND_URL: process.env.FRONTEND_URL || '',
  ACCESS_SECRET: process.env.ACCESS_SECRET || '',
  REFRESH_SECRET: process.env.REFRESH_SECRET || '',
  DB_URL: process.env.DB_URL || '',
  NODE_ENV: process.env.NODE_ENV || 'development',
};

const config = Object.freeze(_config);
export default config;
