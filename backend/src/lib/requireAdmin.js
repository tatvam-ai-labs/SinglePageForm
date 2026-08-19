import crypto from 'node:crypto';
import { config } from '../config.js';

/**
 * Guards the organiser-only endpoints. Uses a timing-safe comparison so the key
 * cannot be discovered one character at a time.
 */
export function requireAdmin(req, res, next) {
  if (!config.adminApiKey) {
    return res.status(503).json({
      ok: false,
      message: 'Admin endpoints are disabled. Set ADMIN_API_KEY in the server environment.',
    });
  }

  const provided = req.get('x-admin-key') || '';
  const expected = config.adminApiKey;
  const providedBuf = Buffer.from(provided);
  const expectedBuf = Buffer.from(expected);

  const matches =
    providedBuf.length === expectedBuf.length && crypto.timingSafeEqual(providedBuf, expectedBuf);

  if (!matches) return res.status(401).json({ ok: false, message: 'Unauthorised.' });
  return next();
}
