import Database from 'better-sqlite3';
import { readFileSync } from 'fs';
import { join } from 'path';

const dbPath = process.env.DB_PATH || './data/command-center.db';

export const db = new Database(dbPath);
db.pragma('journal_mode = WAL');

export function initSchema() {
  const schema = readFileSync(join(process.cwd(), 'src/lib/schema.sql'), 'utf8');
  db.exec(schema);
}

export function getDb() {
  return db;
}
