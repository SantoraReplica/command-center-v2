import Database from 'better-sqlite3';
import { readFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';

// Use /tmp on Vercel (read-only filesystem except /tmp)
const isVercel = process.env.VERCEL === '1';
const dbPath = process.env.DB_PATH || (isVercel ? '/tmp/command-center.db' : './data/command-center.db');

// Ensure directory exists (only for local development, /tmp always exists on Vercel)
const dbDir = dirname(dbPath);
if (!isVercel && !existsSync(dbDir)) {
  mkdirSync(dbDir, { recursive: true });
}

export const db = new Database(dbPath);
db.pragma('journal_mode = WAL');

// Initialize schema if tables don't exist
try {
  const schema = readFileSync(join(process.cwd(), 'src/lib/schema.sql'), 'utf8');
  db.exec(schema);
} catch (e) {
  console.warn('Schema initialization warning:', e);
}

export function initSchema() {
  const schema = readFileSync(join(process.cwd(), 'src/lib/schema.sql'), 'utf8');
  db.exec(schema);
}

export function getDb() {
  return db;
}
