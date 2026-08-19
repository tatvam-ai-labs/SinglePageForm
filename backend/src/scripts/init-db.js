/**
 * One-off helper: create the database (if the role is allowed to) and apply the
 * schema. Handy on a fresh machine.
 *
 *   npm run db:init
 */
import pg from 'pg';
import { config } from '../config.js';
import { ensureSchema, pingDatabase, closePool } from '../db.js';

const { Client } = pg;

async function createDatabaseIfMissing() {
  if (config.db.connectionString) return; // managed hosts create the DB for you

  const admin = new Client({
    host: config.db.host,
    port: config.db.port,
    user: config.db.user,
    password: config.db.password,
    database: 'postgres',
  });

  await admin.connect();
  const exists = await admin.query('SELECT 1 FROM pg_database WHERE datname = $1', [
    config.db.database,
  ]);
  if (exists.rowCount === 0) {
    // Identifiers cannot be parameterised; the name comes from our own .env.
    await admin.query(`CREATE DATABASE "${config.db.database.replace(/"/g, '')}"`);
    console.log(`[init] created database "${config.db.database}"`);
  } else {
    console.log(`[init] database "${config.db.database}" already exists`);
  }
  await admin.end();
}

try {
  await createDatabaseIfMissing();
  const info = await pingDatabase();
  console.log(`[init] connected to "${info.db}"`);
  await ensureSchema();
  console.log('[init] schema applied successfully');
} catch (error) {
  console.error('[init] failed:', error.message);
  process.exitCode = 1;
} finally {
  await closePool();
}
