/**
 * Central runtime configuration.
 * ---------------------------------------------------------------------------
 * Everything an organiser is likely to change (event date, batch names,
 * languages, participant caps) is driven from environment variables so the
 * site can be re-used for the next Parayana without touching code.
 */
import 'dotenv/config';

const str = (value, fallback) =>
  value === undefined || value === null || String(value).trim() === '' ? fallback : String(value).trim();

const int = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const bool = (value, fallback) => {
  if (value === undefined || String(value).trim() === '') return fallback;
  return ['1', 'true', 'yes', 'on'].includes(String(value).trim().toLowerCase());
};

/** Comma separated env value -> trimmed array (empty entries dropped). */
const list = (value, fallback) => {
  const raw = str(value, '');
  if (!raw) return fallback;
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
};

/**
 * Dropdown option lists are pipe separated, because option labels themselves
 * legitimately contain commas (e.g. "Yes, I will attend").
 */
const optionList = (value, fallback) => {
  const raw = str(value, '');
  if (!raw) return fallback;
  return raw
    .split('|')
    .map((item) => item.trim())
    .filter(Boolean);
};

export const config = {
  env: str(process.env.NODE_ENV, 'development'),
  port: int(process.env.PORT, 4000),
  isProd: str(process.env.NODE_ENV, 'development') === 'production',

  db: {
    // Either give a single DATABASE_URL or the discrete PG* values below.
    connectionString: str(process.env.DATABASE_URL, ''),
    host: str(process.env.PGHOST, 'localhost'),
    port: int(process.env.PGPORT, 5432),
    user: str(process.env.PGUSER, 'postgres'),
    password: str(process.env.PGPASSWORD, 'postgres'),
    database: str(process.env.PGDATABASE, 'lalitha_parayana'),
    ssl: bool(process.env.PGSSL, false),
    maxPool: int(process.env.PG_POOL_MAX, 10),
  },

  // Comma separated list of allowed browser origins. "*" allows everything.
  corsOrigins: list(process.env.CORS_ORIGINS, ['http://localhost:3000']),

  // Shared secret for the organiser-only endpoints (list / stats / CSV export).
  adminApiKey: str(process.env.ADMIN_API_KEY, ''),

  // Salt used to hash the submitter IP. We store a hash (not the raw IP) so we
  // can spot abuse without keeping unnecessary personal data.
  ipSalt: str(process.env.IP_HASH_SALT, 'change-me-in-production'),

  // Reject a second registration from the same mobile for the same event date.
  blockDuplicateMobile: bool(process.env.BLOCK_DUPLICATE_MOBILE, true),

  rateLimit: {
    windowMs: int(process.env.RATE_LIMIT_WINDOW_MS, 15 * 60 * 1000),
    max: int(process.env.RATE_LIMIT_MAX, 20),
  },

  /**
   * Event definition. The frontend pulls this from GET /api/event-config so the
   * dropdowns on the form and the values accepted by the API can never drift.
   */
  event: {
    name: str(process.env.EVENT_NAME, 'Sri Lalitha Sahasranama Parayana Mahotsavam'),
    // ISO date (YYYY-MM-DD). Leave EVENT_DATES empty for a single-date event.
    dates: list(process.env.EVENT_DATES, [str(process.env.EVENT_DATE, '2026-09-20')]),
    venue: str(process.env.EVENT_VENUE, 'RBT Ground, Hyderabad'),
    registrationIdPrefix: str(process.env.REGISTRATION_ID_PREFIX, 'LSP'),
    minParticipants: int(process.env.MIN_PARTICIPANTS, 1),
    maxParticipants: int(process.env.MAX_PARTICIPANTS, 20),
    sittingOptions: optionList(process.env.SITTING_OPTIONS, ['Batch 1', 'Batch 2', 'Batch 3', 'No Preference']),
    languageOptions: optionList(process.env.LANGUAGE_OPTIONS, [
      'Telugu',
      'Sanskrit',
      'English Transliteration',
      'Other',
    ]),
    attendanceOptions: optionList(process.env.ATTENDANCE_OPTIONS, [
      'Yes, I will attend',
      'Not Sure',
      'Unable to Attend',
    ]),
    // Set to true only if the organiser genuinely needs an ID reference.
    idProofRequired: bool(process.env.ID_PROOF_REQUIRED, false),
  },
};

export default config;
