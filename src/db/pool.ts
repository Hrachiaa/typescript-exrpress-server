import dotenv from 'dotenv';
dotenv.config();
import { Pool } from 'pg';

const { DATABASE_URL, DB_SSL } = process.env;

if (!DATABASE_URL) {
    throw new Error('DATABASE_URL не задан в .env');
}

const pool = new Pool({
    connectionString: DATABASE_URL,
    ssl: DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
});

export default pool;
