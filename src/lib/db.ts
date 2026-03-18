import Database from 'better-sqlite3';
import { readFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';

const dbPath = process.env.DB_PATH || './data/command-center.db';

// Ensure directory exists
const dbDir = dirname(dbPath);
if (!existsSync(dbDir)) {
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
