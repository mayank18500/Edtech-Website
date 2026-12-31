import 'dotenv/config';
import pg from 'pg';
export const pool = process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('USER:PASSWORD') ? new pg.Pool({
 connectionString: process.env.DATABASE_URL, max: 8, idleTimeoutMillis: 30000, connectionTimeoutMillis: 5000
}) : null;
export function requireDb(){ if(!pool) throw Object.assign(new Error('Database is not configured. Add DATABASE_URL to .env.'),{status:503}); return pool; }
