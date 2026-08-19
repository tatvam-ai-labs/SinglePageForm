/**
 * /api/registrations
 * ---------------------------------------------------------------------------
 * POST   /                 public - create a registration
 * GET    /                 admin  - paginated list (also ?format=csv)
 * GET    /stats            admin  - counts for the organiser dashboard
 * GET    /:registrationId  admin  - single registration lookup
 */
import express from 'express';
import rateLimit from 'express-rate-limit';
import { config } from '../config.js';
import { query } from '../db.js';
import { registrationSchema, formatZodErrors } from '../validation.js';
import { asyncHandler } from '../lib/asyncHandler.js';
import { requireAdmin } from '../lib/requireAdmin.js';
import { nextRegistrationId, hashIp, toApiShape, toCsv } from '../lib/helpers.js';

export const registrationsRouter = express.Router();

/** Throttle submissions per IP so the form cannot be flooded. */
const submitLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    ok: false,
    message: 'Too many registration attempts from this device. Please try again in a few minutes.',
  },
});

/* -------------------------------------------------------------------------- */
/* CREATE                                                                     */
/* -------------------------------------------------------------------------- */

registrationsRouter.post(
  '/',
  submitLimiter,
  asyncHandler(async (req, res) => {
    const parsed = registrationSchema.safeParse(req.body ?? {});

    if (!parsed.success) {
      return res.status(422).json({
        ok: false,
        message: 'Please correct the highlighted fields.',
        errors: formatZodErrors(parsed.error),
      });
    }

    const data = parsed.data;

    // Honeypot hit - pretend everything is fine, but do not persist anything.
    if (data.website) {
      return res.status(202).json({ ok: true, message: 'Received.' });
    }

    if (config.blockDuplicateMobile) {
      const existing = await query(
        'SELECT registration_id FROM registrations WHERE mobile = $1 AND event_date = $2 LIMIT 1',
        [data.mobile, data.eventDate],
      );
      if (existing.rowCount > 0) {
        return res.status(409).json({
          ok: false,
          message: 'This mobile number is already registered for this date.',
          errors: { mobile: 'This mobile number is already registered for this date.' },
          registrationId: existing.rows[0].registration_id,
        });
      }
    }

    const registrationId = await nextRegistrationId(data.eventDate);

    const { rows } = await query(
      `INSERT INTO registrations (
         registration_id, full_name, trust_name, member_reference, mobile, event_date,
         sitting_preference, language, id_reference, attendance_confirmation,
         participants, remarks, consent, source, ip_hash, user_agent
       ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)
       RETURNING *`,
      [
        registrationId,
        data.fullName,
        data.trustName,
        data.memberReference,
        data.mobile,
        data.eventDate,
        data.sittingPreference,
        data.language,
        data.idReference,
        data.attendanceConfirmation,
        data.participants,
        data.remarks,
        data.consent,
        'web',
        hashIp(req.ip),
        (req.get('user-agent') || '').slice(0, 250),
      ],
    );

    // ---------------------------------------------------------------------
    // BACKEND INTEGRATION HOOK
    // This is the place to fan the registration out to other systems, e.g.
    // send a WhatsApp / SMS confirmation, append a row to a Google Sheet, or
    // notify the organisers. Keep it non-blocking so a downstream outage can
    // never fail a devotee's registration.
    // ---------------------------------------------------------------------

    return res.status(201).json({
      ok: true,
      message: 'Registration received.',
      data: toApiShape(rows[0]),
    });
  }),
);

/* -------------------------------------------------------------------------- */
/* ORGANISER ENDPOINTS (protected by the x-admin-key header)                  */
/* -------------------------------------------------------------------------- */

registrationsRouter.get(
  '/stats',
  requireAdmin,
  asyncHandler(async (_req, res) => {
    const { rows } = await query(
      `SELECT
         COUNT(*)::int                        AS total_registrations,
         COALESCE(SUM(participants), 0)::int  AS total_participants,
         COUNT(*) FILTER (WHERE attendance_confirmation ILIKE 'Yes%')::int AS confirmed,
         COUNT(*) FILTER (WHERE created_at > now() - interval '24 hours')::int AS last_24h
       FROM registrations`,
    );

    const byBatch = await query(
      `SELECT sitting_preference AS label,
              COUNT(*)::int AS count,
              COALESCE(SUM(participants), 0)::int AS participants
         FROM registrations GROUP BY sitting_preference ORDER BY label`,
    );

    const byLanguage = await query(
      `SELECT language AS label, COUNT(*)::int AS count
         FROM registrations GROUP BY language ORDER BY count DESC`,
    );

    res.json({
      ok: true,
      data: { ...rows[0], byBatch: byBatch.rows, byLanguage: byLanguage.rows },
    });
  }),
);

registrationsRouter.get(
  '/',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 50, 1), 500);
    const offset = Math.max(Number.parseInt(req.query.offset, 10) || 0, 0);
    const search = String(req.query.q || '').trim();

    const where = search
      ? 'WHERE full_name ILIKE $3 OR mobile ILIKE $3 OR registration_id ILIKE $3'
      : '';
    const params = search ? [limit, offset, `%${search}%`] : [limit, offset];

    const { rows } = await query(
      `SELECT * FROM registrations ${where} ORDER BY created_at DESC LIMIT $1 OFFSET $2`,
      params,
    );

    if (req.query.format === 'csv') {
      const csv = toCsv(rows, [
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
      ]);
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="parayana-registrations.csv"');
      // Leading BOM so Excel opens the Telugu / Devanagari characters correctly.
      return res.send(String.fromCharCode(0xfeff) + csv);
    }

    const total = await query('SELECT COUNT(*)::int AS count FROM registrations');
    return res.json({
      ok: true,
      data: rows.map(toApiShape),
      pagination: { limit, offset, total: total.rows[0].count },
    });
  }),
);

registrationsRouter.get(
  '/:registrationId',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const { rows } = await query('SELECT * FROM registrations WHERE registration_id = $1', [
      req.params.registrationId,
    ]);
    if (rows.length === 0) {
      return res.status(404).json({ ok: false, message: 'Registration not found.' });
    }
    return res.json({ ok: true, data: toApiShape(rows[0]) });
  }),
);
