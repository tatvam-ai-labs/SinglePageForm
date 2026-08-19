/**
 * Sri Lalitha Sahasranama Parayana Mahotsavam - Registration API
 * ---------------------------------------------------------------------------
 * Node + Express + PostgreSQL.
 *
 *   npm run dev     start with file watching
 *   npm start       production start
 *
 * The schema is applied automatically on boot, so the only setup step is
 * creating the database itself (see README.md).
 */
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import morgan from 'morgan';
import { config } from './config.js';
import { ensureSchema, pingDatabase, syncDuplicatePolicy, closePool } from './db.js';
import { registrationsRouter } from './routes/registrations.js';

const app = express();

// Behind nginx / Render / Railway the real client IP arrives in X-Forwarded-For.
app.set('trust proxy', 1);
app.disable('x-powered-by');

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(compression());
app.use(express.json({ limit: '32kb' }));
app.use(express.urlencoded({ extended: false, limit: '32kb' }));
app.use(morgan(config.isProd ? 'combined' : 'dev'));

/** Allow only the configured origins (or everything when CORS_ORIGINS="*"). */
app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true); // curl / server-to-server
      if (config.corsOrigins.includes('*') || config.corsOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} is not allowed by CORS`));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'x-admin-key'],
    maxAge: 86400,
  }),
);

/* -------------------------------------------------------------------------- */
/* Routes                                                                     */
/* -------------------------------------------------------------------------- */

app.get('/api/health', async (_req, res) => {
  try {
    const info = await pingDatabase();
    res.json({
      ok: true,
      service: 'lalitha-parayana-api',
      env: config.env,
      database: { connected: true, name: info.db, version: info.version.split(',')[0] },
      time: new Date().toISOString(),
    });
  } catch (error) {
    res.status(503).json({ ok: false, database: { connected: false, error: error.message } });
  }
});

/**
 * Public event configuration.
 * The registration form reads its dropdown options from here, so an organiser
 * can change the batches, languages or participant cap by editing .env and
 * restarting the API - no redeploy of the website required.
 */
app.get('/api/event-config', (_req, res) => {
  res.json({
    ok: true,
    data: {
      name: config.event.name,
      dates: config.event.dates,
      venue: config.event.venue,
      sittingOptions: config.event.sittingOptions,
      languageOptions: config.event.languageOptions,
      attendanceOptions: config.event.attendanceOptions,
      minParticipants: config.event.minParticipants,
      maxParticipants: config.event.maxParticipants,
      idProofRequired: config.event.idProofRequired,
    },
  });
});

app.use('/api/registrations', registrationsRouter);

/* -------------------------------------------------------------------------- */
/* 404 + error handling                                                       */
/* -------------------------------------------------------------------------- */

app.use((_req, res) => res.status(404).json({ ok: false, message: 'Not found.' }));

// eslint-disable-next-line no-unused-vars -- Express identifies error handlers by arity
app.use((error, _req, res, _next) => {
  const isCors = /not allowed by CORS/.test(error.message || '');
  if (!isCors) console.error('[api] unhandled error:', error);

  // Race with the unique index when two identical submissions arrive together.
  if (error.code === '23505') {
    return res.status(409).json({
      ok: false,
      message: 'This mobile number is already registered for this date.',
      errors: { mobile: 'This mobile number is already registered for this date.' },
    });
  }

  return res.status(isCors ? 403 : 500).json({
    ok: false,
    message: isCors
      ? 'This origin is not permitted to call the registration API.'
      : 'Something went wrong while saving your registration. Please try again.',
    ...(config.isProd ? {} : { detail: error.message }),
  });
});

/* -------------------------------------------------------------------------- */
/* Boot                                                                       */
/* -------------------------------------------------------------------------- */

async function start() {
  try {
    const info = await pingDatabase();
    console.log(`[db] connected to "${info.db}"`);
    await ensureSchema();
    await syncDuplicatePolicy();
    console.log('[db] schema ready');
  } catch (error) {
    console.error('\n[db] FAILED TO CONNECT TO POSTGRESQL');
    console.error(`     ${error.message}`);
    console.error('     Check the PG* / DATABASE_URL values in backend/.env\n');
    process.exit(1);
  }

  const server = app.listen(config.port, () => {
    console.log(`[api] listening on http://localhost:${config.port} (${config.env})`);
    console.log(`[api] allowed origins: ${config.corsOrigins.join(', ')}`);
  });

  const shutdown = async (signal) => {
    console.log(`\n[api] ${signal} received, shutting down...`);
    server.close(async () => {
      await closePool();
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 10_000).unref();
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

start();
