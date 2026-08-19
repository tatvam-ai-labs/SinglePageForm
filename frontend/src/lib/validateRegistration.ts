/**
 * Client-side validation.
 * ---------------------------------------------------------------------------
 * This exists purely for a fast, friendly experience - errors appear inline as
 * the devotee moves through the form instead of as browser alerts.
 *
 * It is NOT a security boundary. The Express API re-validates every one of
 * these rules with the same messages before anything reaches PostgreSQL.
 */
import type { FieldErrors, RegistrationPayload } from './types';

/** Indian mobile numbers: 10 digits beginning 6-9, after stripping +91 / 0. */
export const normaliseMobile = (value: string) =>
  value.replace(/[\s\-()]/g, '').replace(/^(\+?91|0)/, '');

export const isValidMobile = (value: string) => /^[6-9]\d{9}$/.test(normaliseMobile(value));

interface Limits {
  minParticipants: number;
  maxParticipants: number;
  idProofRequired: boolean;
}

export function validateRegistration(values: RegistrationPayload, limits: Limits): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!values.mobile.trim()) {
    errors.mobile = 'Please enter your mobile number.';
  } else if (!isValidMobile(values.mobile)) {
    errors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
  }

  if (!values.eventDate) errors.eventDate = 'Please select the event date.';
  if (!values.sittingPreference) errors.sittingPreference = 'Please choose a sitting / batch preference.';
  if (!values.language) errors.language = 'Please choose the language you will read in.';
  if (!values.attendanceConfirmation) errors.attendanceConfirmation = 'Please confirm your attendance.';

  if (limits.idProofRequired && !values.idReference.trim()) {
    errors.idReference = 'Please enter your ID reference.';
  }

  const count = Number(values.participants);
  if (!Number.isFinite(count) || !Number.isInteger(count)) {
    errors.participants = 'Please enter the number of participants.';
  } else if (count < limits.minParticipants) {
    errors.participants = `Minimum ${limits.minParticipants} participant.`;
  } else if (count > limits.maxParticipants) {
    errors.participants = `Maximum ${limits.maxParticipants} participants per registration.`;
  }

  if (!values.consent) errors.consent = 'Please confirm the declaration to continue.';

  return errors;
}

/** Human readable date for the confirmation screen and the WhatsApp message. */
export function formatEventDate(iso: string, fallback: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return fallback;
  const [year, month, day] = iso.split('-').map(Number);
  // Construct in UTC so the label never shifts by a day across timezones.
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
