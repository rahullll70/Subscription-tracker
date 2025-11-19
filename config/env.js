import { config } from 'dotenv';

const nodeEnv = process.env.NODE_ENV || 'development';
process.env.NODE_ENV = nodeEnv;

const tryLoad = (path) => {
  const result = config({ path, override: true });
  if (result.error && result.error.code !== 'ENOENT') {
    throw result.error;
  }
};

config(); // base .env
tryLoad(`.env.${nodeEnv}`);
tryLoad(`.env.${nodeEnv}.local`);

export const NODE_ENV = nodeEnv;
export const PORT = process.env.PORT || 5500;
export const DB_URI = process.env.DB_URI || process.env.MONGODB_URI;
export const JWT_SECRET = process.env.JWT_SECRET;
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN;
export const ARCJET_KEY = process.env.ARCJET_KEY;
export const QSTASH_TOKEN = process.env.QSTASH_TOKEN;
export const QSTASH_URL = process.env.QSTASH_URL;
export const SERVER_URL = process.env.SERVER_URL || `http://localhost:${PORT}`;
export const EMAIL_PASSWORD = process.env.EMAIL_PASSWORD;
