import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import config from '../config';
import schema from './schema';

const db = drizzle(config.DB_URL, {
  logger: true,
  schema,
});

export default db;
