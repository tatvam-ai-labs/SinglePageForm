/**
 * PostgreSQL connection pool + schema bootstrap.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import { config } from './config.js';

const { Pool } = pg;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Return DATE columns as plain "YYYY-MM-DD" strings instead of JS Date objects,
// so an event date never shifts because of the server timezone.
pg.types.setTypeParser(1082, (value) => value);

const poolConfig = config.db.connectionString
  ? {
      connectionString: config.db.connectionString,
      ssl: config.db.ssl ? { rejectUnauthorized: false } : false,
      max: config.db.maxPool,
    }
  : {
      host: config.db.host,
      port: config.db.port,
      user: config.db.user,
      password: config.db.password,
      database: config.db.database,
      ssl: config.db.ssl ? { rejectUnauthorized: false } : false,
      max: config.db.maxPool,
    };

export const pool = new Pool({
  ...poolConfig,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 10_000,
  application_name: 'lalitha-parayana-api',
});

pool.on('error', (err) => {
  // A pooled client died while idle (e.g. Postgres restarted). Log and let the
  // pool create a fresh connection on the next query.
  console.error('[db] idle client error:', err.message);
});

/** Small helper so routes never touch the pool directly. */
export const query = (text, params) => pool.query(text, params);

/** Run a set of statements inside a single transaction. */
export async function withTransaction(handler) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await handler(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

/** Verify connectivity and report the server version. */
export async function pingDatabase() {
  const { rows } = await pool.query('SELECT current_database() AS db, version() AS version');
  return rows[0];
}

/** Apply schema.sql. Safe to run on every boot - all statements are idempotent. */
export async function ensureSchema() {
  const sql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  await pool.query(sql);
}

/**
 * Drop the (mobile, event_date) unique index when duplicates are allowed, so the
 * BLOCK_DUPLICATE_MOBILE switch is honoured at the database level too.
 */
export async function syncDuplicatePolicy() {
  if (config.blockDuplicateMobile) return;
  await pool.query('DROP INDEX IF EXISTS uniq_registration_mobile_date');
}

export async function closePool() {
  await pool.end();
}
