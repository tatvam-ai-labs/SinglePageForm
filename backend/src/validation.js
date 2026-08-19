/**
 * Server-side validation for the registration payload.
 *
 * The browser validates the same rules for a fast, friendly UX, but the server
 * NEVER trusts that - every field is re-checked, trimmed and length-capped here.
 */
import { z } from 'zod';
import { config } from './config.js';

/** Collapse whitespace and cap length so a stray paste cannot bloat the table. */
const text = (max) =>
  z
    .string()
    .transform((value) => value.replace(/\s+/g, ' ').trim())
    .refine((value) => value.length <= max, { message: `Must be ${max} characters or fewer` });

const optionalText = (max) =>
  z
    .union([z.string(), z.null(), z.undefined()])
    .transform((value) => (typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : ''))
    .refine((value) => value.length <= max, { message: `Must be ${max} characters or fewer` })
    .transform((value) => (value === '' ? null : value));

/**
 * Indian mobile numbers: 10 digits starting with 6-9.
 * Accepts +91 / 0 / spaces / dashes and normalises to the bare 10 digits.
 */
const mobile = z
  .string({ required_error: 'Please enter your mobile number.' })
  .transform((value) => value.replace(/[\s\-()]/g, '').replace(/^(\+?91|0)/, ''))
  .refine((value) => /^[6-9]\d{9}$/.test(value), {
    message: 'Please enter a valid 10-digit Indian mobile number.',
  });

const eventDate = z
  .string({ required_error: 'Please select the event date.' })
  .refine((value) => /^\d{4}-\d{2}-\d{2}$/.test(value), { message: 'Please select a valid date.' })
  .refine((value) => config.event.dates.includes(value), {
    message: 'Please select one of the announced Parayana dates.',
  });

export const registrationSchema = z.object({
  fullName: text(120).refine((value) => value.length >= 2, {
    message: 'Please enter your full name.',
  }),
  trustName: optionalText(150),
  memberReference: optionalText(150),
  mobile,
  eventDate,
  sittingPreference: z.string().refine((value) => config.event.sittingOptions.includes(value), {
    message: 'Please choose a sitting / batch preference.',
  }),
  language: z.string().refine((value) => config.event.languageOptions.includes(value), {
    message: 'Please choose the language you will read in.',
  }),
  idReference: config.event.idProofRequired
    ? text(60).refine((value) => value.length >= 4, { message: 'Please enter your ID reference.' })
    : optionalText(60),
  attendanceConfirmation: z
    .string()
    .refine((value) => config.event.attendanceOptions.includes(value), {
      message: 'Please confirm your attendance.',
    }),
  participants: z.coerce
    .number({ invalid_type_error: 'Please enter the number of participants.' })
    .int('Please enter a whole number.')
    .min(config.event.minParticipants, `Minimum ${config.event.minParticipants} participant.`)
    .max(config.event.maxParticipants, `Maximum ${config.event.maxParticipants} participants per registration.`),
  remarks: optionalText(500),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'Please confirm the declaration to continue.' }),
  }),
  // Honeypot: real devotees never see this field, bots happily fill it in.
  // Accepted by the schema on purpose - the route silently discards any
  // submission that filled it in, rather than telling the bot it was caught.
  website: z.string().max(200).optional(),
});

/**
 * Flatten a ZodError into { field: "first message" } so the UI can render the
 * error inline, right under the offending input.
 */
export function formatZodErrors(error) {
  const fieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return fieldErrors;
}
