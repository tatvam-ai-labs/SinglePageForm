/**
 * Small shared helpers - registration ids, IP hashing, CSV building.
 */
import crypto from 'node:crypto';
import { config } from '../config.js';
import { query } from '../db.js';

/**
 * Human friendly registration id, e.g. LSP-2026-0001.
 * The counter comes from a Postgres sequence, so it stays unique even when two
 * devotees submit the form at exactly the same moment.
 */
export async function nextRegistrationId(eventDate) {
  const { rows } = await query("SELECT nextval('registration_number_seq') AS value");
  const serial = String(rows[0].value).padStart(4, '0');
  const year = /^\d{4}/.test(eventDate) ? eventDate.slice(0, 4) : new Date().getFullYear();
  return `${config.event.registrationIdPrefix}-${year}-${serial}`;
}

/** Store a salted hash of the IP for abuse detection - never the raw address. */
export function hashIp(ip) {
  if (!ip) return null;
  return crypto.createHash('sha256').update(`${ip}:${config.ipSalt}`).digest('hex').slice(0, 32);
}

/** Map a database row to the JSON shape the browser expects. */
export function toApiShape(row) {
  return {
    registrationId: row.registration_id,
    fullName: row.full_name,
    trustName: row.trust_name,
    memberReference: row.member_reference,
    mobile: row.mobile,
    eventDate: row.event_date,
    sittingPreference: row.sitting_preference,
    language: row.language,
    idReference: row.id_reference,
    attendanceConfirmation: row.attendance_confirmation,
    participants: row.participants,
    remarks: row.remarks,
    consent: row.consent,
    status: row.status,
    createdAt: row.created_at,
  };
}

/** RFC-4180 flavoured CSV so the sheet opens cleanly in Excel. */
export function toCsv(rows, columns) {
  const escape = (value) => {
    if (value === null || value === undefined) return '';
    const text = String(value);
    return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  const header = columns.map((column) => escape(column.label)).join(',');
  const body = rows.map((row) => columns.map((column) => escape(row[column.key])).join(','));
  return [header, ...body].join('\r\n');
}
