import Database from 'better-sqlite3';
import { readFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';

let db: Database.Database | null = null;

function getDbPath(): string {
  const isVercel = process.env.VERCEL === '1';
  return process.env.DB_PATH || (isVercel ? '/tmp/command-center.db' : './data/command-center.db');
}

function ensureDir(dbPath: string) {
  const isVercel = process.env.VERCEL === '1';
  const dbDir = dirname(dbPath);
  if (!isVercel && !existsSync(dbDir)) {
    mkdirSync(dbDir, { recursive: true });
  }
}

function initDb(): Database.Database {
  const dbPath = getDbPath();
  ensureDir(dbPath);
  
  const database = new Database(dbPath);
  database.pragma('journal_mode = WAL');
  
  // Initialize schema
  try {
    const schema = readFileSync(join(process.cwd(), 'src/lib/schema.sql'), 'utf8');
    database.exec(schema);
  } catch (e) {
    console.warn('Schema initialization warning:', e);
  }
  
  return database;
}

export function getDb(): Database.Database {
  if (!db) {
    db = initDb();
  }
  return db;
}

// For backward compatibility
export { getDb as db };

export function initSchema() {
  const db = getDb();
  const schema = readFileSync(join(process.cwd(), 'src/lib/schema.sql'), 'utf8');
  db.exec(schema);
}
