/**
 * Export every registration to exports/registrations-<timestamp>.csv
 *
 *   npm run db:export
 */
import fs from 'node:fs';
import path from 'node:path';
import { query, closePool } from '../db.js';
import { toCsv } from '../lib/helpers.js';

const COLUMNS = [
  { key: 'registration_id', label: 'Registration ID' },
  { key: 'full_name', label: 'Full Name' },
  { key: 'trust_name', label: 'Trust / Organization' },
  { key: 'member_reference', label: 'Member / Reference' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'event_date', label: 'Event Date' },
  { key: 'sitting_preference', label: 'Sitting Preference' },
  { key: 'language', label: 'Language' },
  { key: 'attendance_confirmation', label: 'Attendance' },
  { key: 'participants', label: 'Participants' },
  { key: 'remarks', label: 'Remarks' },
  { key: 'created_at', label: 'Registered At' },
];

try {
  const { rows } = await query('SELECT * FROM registrations ORDER BY created_at ASC');
  const dir = path.resolve(process.cwd(), 'exports');
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `registrations-${new Date().toISOString().slice(0, 10)}.csv`);
  fs.writeFileSync(file, String.fromCharCode(0xfeff) + toCsv(rows, COLUMNS), 'utf8');
  console.log(`[export] ${rows.length} registrations written to ${file}`);
} catch (error) {
  console.error('[export] failed:', error.message);
  process.exitCode = 1;
} finally {
  await closePool();
}
