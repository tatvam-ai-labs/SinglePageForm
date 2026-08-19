'use client';

/**
 * RegistrationForm
 * ---------------------------------------------------------------------------
 * The heart of the page. Ivory card, thin gold border, 52px tall inputs and
 * inline errors - never a browser alert.
 *
 * Data flow:
 *   this form  ->  POST /api/register (Next.js route handler)
 *              ->  POST /api/registrations (Express)
 *              ->  PostgreSQL
 *
 * The route handler keeps the API URL server-side, so the browser never learns
 * where the database lives, and no personal data is ever put in a URL.
 */
import { useEffect, useRef, useState } from 'react';
import { eventConfig } from '@/lib/eventConfig';
import { validateRegistration, normaliseMobile } from '@/lib/validateRegistration';
import type {
  FieldErrors,
  RegistrationPayload,
  RegistrationRecord,
  RemoteEventConfig,
} from '@/lib/types';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import SuccessModal from './SuccessModal';
import { Field, errorProps } from './FormField';
import { Lotus, SriChakra } from './Ornaments';

const EMPTY_FORM: RegistrationPayload = {
  fullName: '',
  trustName: '',
  memberReference: '',
  mobile: '',
  eventDate: eventConfig.eventDateISO,
  sittingPreference: '',
  language: '',
  idReference: '',
  attendanceConfirmation: '',
  participants: 1,
  remarks: '',
  consent: false,
  website: '',
};

export default function RegistrationForm() {
  const [values, setValues] = useState<RegistrationPayload>(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<RegistrationRecord | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  /**
   * Dropdown options come from the API when it is reachable, so organisers can
   * add a batch or a language without redeploying the website. The values in
   * eventConfig.ts are the fallback when the API is unavailable.
   */
  const [options, setOptions] = useState<RemoteEventConfig>({
    dates: [eventConfig.eventDateISO],
    sittingOptions: [...eventConfig.sittingOptions],
    languageOptions: [...eventConfig.languageOptions],
    attendanceOptions: [...eventConfig.attendanceOptions],
    minParticipants: eventConfig.minParticipants,
    maxParticipants: eventConfig.maxParticipants,
    idProofRequired: eventConfig.idProofRequired,
  });

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/event-config', { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((body) => {
        if (body?.ok && body.data) setOptions((current) => ({ ...current, ...body.data }));
      })
      .catch(() => {
        /* API offline - keep the local fallback options. */
      });
    return () => controller.abort();
  }, []);

  const singleDate = options.dates.length <= 1;

  /** Update one field and clear its error the moment the devotee corrects it. */
  const setField = <K extends keyof RegistrationPayload>(key: K, value: RegistrationPayload[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
    setFormError('');
  };

  const stepParticipants = (delta: number) => {
    const current = Number(values.participants) || options.minParticipants;
    const next = Math.min(Math.max(current + delta, options.minParticipants), options.maxParticipants);
    setField('participants', next);
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError('');

    const found = validateRegistration(values, options);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      // Move focus to the first problem so keyboard and screen reader users
      // are taken straight to it.
      const firstKey = Object.keys(found)[0];
      const node = formRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`);
      node?.focus();
      node?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, mobile: normaliseMobile(values.mobile) }),
      });
      const body = await response.json().catch(() => null);

      if (!response.ok || !body?.ok) {
        if (body?.errors) setErrors(body.errors as FieldErrors);
        setFormError(body?.message || 'We could not save your registration. Please try again.');
        return;
      }

      setConfirmed(body.data as RegistrationRecord);
      setValues({ ...EMPTY_FORM, eventDate: values.eventDate });
      setErrors({});
    } catch {
      setFormError(
        'We could not reach the registration server. Please check your connection and try again.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="registration" className="section bg-sanctum scroll-mt-16">
      <SriChakra className="pointer-events-none absolute -right-24 top-24 h-72 w-72 text-gold/[0.07] animate-spin-slow" />

      <div className="shell relative">
        <SectionHeading
          title="PARAYANA REGISTRATION"
          subtitle="Register your participation in the sacred Sri Lalitha Sahasranama Parayana."
        />

        <Reveal className="mx-auto max-w-5xl">
          <div className="sacred-card is-static gold-frame relative px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
            <Lotus className="absolute -top-4 left-1/2 h-7 w-11 -translate-x-1/2 bg-ivory px-1 text-gold" />

            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              {/* Honeypot - hidden from people, irresistible to bots. */}
              <div className="absolute -left-[9999px] top-0" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={(event) => setField('website', event.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {/* Row 1 - Full name / Trust / Member reference */}
                <Field id="fullName" label="Full Name" required error={errors.fullName}>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    className="field-input"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    maxLength={120}
                    value={values.fullName}
                    onChange={(event) => setField('fullName', event.target.value)}
                    {...errorProps('fullName', errors.fullName)}
                  />
                </Field>

                <Field id="trustName" label="Trust / Organization Name" error={errors.trustName}>
                  <input
                    id="trustName"
                    name="trustName"
                    type="text"
                    className="field-input"
                    placeholder="Enter trust or organization name"
                    autoComplete="organization"
                    maxLength={150}
                    value={values.trustName}
                    onChange={(event) => setField('trustName', event.target.value)}
                    {...errorProps('trustName', errors.trustName)}
                  />
                </Field>

                <Field id="memberReference" label="Member / Reference Details" error={errors.memberReference}>
                  <input
                    id="memberReference"
                    name="memberReference"
                    type="text"
                    className="field-input"
                    placeholder="Enter member/reference details"
                    maxLength={150}
                    value={values.memberReference}
                    onChange={(event) => setField('memberReference', event.target.value)}
                    {...errorProps('memberReference', errors.memberReference)}
                  />
                </Field>

                {/* Row 2 - Date / Sitting preference / Voter ID */}
                <Field
                  id="eventDate"
                  label="Date"
                  required
                  error={errors.eventDate}
                  hint={singleDate ? 'Parayana date - fixed by the organisers' : undefined}
                >
                  {singleDate ? (
                    <input
                      id="eventDate"
                      name="eventDate"
                      type="date"
                      className="field-input"
                      value={values.eventDate}
                      readOnly
                      {...errorProps('eventDate', errors.eventDate, 'hint')}
                    />
                  ) : (
                    <select
                      id="eventDate"
                      name="eventDate"
                      className="field-input"
                      value={values.eventDate}
                      onChange={(event) => setField('eventDate', event.target.value)}
                      {...errorProps('eventDate', errors.eventDate)}
                    >
                      <option value="">Select Date</option>
                      {options.dates.map((date) => (
                        <option key={date} value={date}>
                          {date}
                        </option>
                      ))}
                    </select>
                  )}
                </Field>

                <Field id="sittingPreference" label="Sitting Preference" required error={errors.sittingPreference}>
                  <select
                    id="sittingPreference"
                    name="sittingPreference"
                    className="field-input"
                    value={values.sittingPreference}
                    onChange={(event) => setField('sittingPreference', event.target.value)}
                    {...errorProps('sittingPreference', errors.sittingPreference)}
                  >
                    <option value="">Select Sitting / Batch</option>
                    {options.sittingOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </Field>

                {/* Optional unless the organisers switch it on, and we always
                    say why it is being collected. */}
                <Field
                  id="idReference"
                  label="Voter ID / ID Proof"
                  required={options.idProofRequired}
                  error={errors.idReference}
                  hint={
                    options.idProofRequired
                      ? 'Collected only for venue entry verification and shared with no one else. Please do not upload photographs of your ID.'
                      : 'Optional. Only add a reference number if the organisers have asked for it.'
                  }
                >
                  <input
                    id="idReference"
                    name="idReference"
                    type="text"
                    className="field-input"
                    placeholder="Enter ID reference if required"
                    maxLength={60}
                    value={values.idReference}
                    onChange={(event) => setField('idReference', event.target.value)}
                    {...errorProps('idReference', errors.idReference, 'hint')}
                  />
                </Field>

                {/* Row 3 - Contact number / Language / Confirm attendance */}
                <Field
                  id="mobile"
                  label="Contact Number"
                  required
                  error={errors.mobile}
                  hint="10-digit Indian mobile number"
                >
                  <div className="relative">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-medium text-ink-soft">
                      +91
                    </span>
                    <input
                      id="mobile"
                      name="mobile"
                      type="tel"
                      inputMode="numeric"
                      className="field-input !pl-14"
                      placeholder="Enter your mobile number"
                      autoComplete="tel-national"
                      maxLength={13}
                      value={values.mobile}
                      // Numbers only - typing a letter simply does nothing.
                      onChange={(event) => setField('mobile', event.target.value.replace(/[^\d]/g, ''))}
                      {...errorProps('mobile', errors.mobile, 'hint')}
                    />
                  </div>
                </Field>

                <Field id="language" label="Language to Read" required error={errors.language}>
                  <select
                    id="language"
                    name="language"
                    className="field-input"
                    value={values.language}
                    onChange={(event) => setField('language', event.target.value)}
                    {...errorProps('language', errors.language)}
                  >
                    <option value="">Select Language</option>
                    {options.languageOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field
                  id="attendanceConfirmation"
                  label="Confirm to Attend"
                  required
                  error={errors.attendanceConfirmation}
                >
                  <select
                    id="attendanceConfirmation"
                    name="attendanceConfirmation"
                    className="field-input"
                    value={values.attendanceConfirmation}
                    onChange={(event) => setField('attendanceConfirmation', event.target.value)}
                    {...errorProps('attendanceConfirmation', errors.attendanceConfirmation)}
                  >
                    <option value="">Select</option>
                    {options.attendanceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </Field>

                {/* Row 4 - Number of participants / Remarks (spans the remaining two columns) */}
                <Field
                  id="participants"
                  label="Number of Participants"
                  required
                  error={errors.participants}
                  hint={`Between ${options.minParticipants} and ${options.maxParticipants}`}
                >
                  <div className="flex items-stretch gap-2">
                    <button
                      type="button"
                      onClick={() => stepParticipants(-1)}
                      className="tap-safe w-14 shrink-0 rounded-xl border border-gold/50 bg-cream text-2xl leading-none text-burgundy transition-colors hover:border-gold hover:bg-gold/15 disabled:opacity-40"
                      disabled={Number(values.participants) <= options.minParticipants}
                      aria-label="Decrease number of participants"
                    >
                      &minus;
                    </button>
                    <input
                      id="participants"
                      name="participants"
                      type="number"
                      inputMode="numeric"
                      className="field-input no-spinner text-center text-lg font-semibold"
                      min={options.minParticipants}
                      max={options.maxParticipants}
                      step={1}
                      value={values.participants}
                      onChange={(event) => setField('participants', event.target.value)}
                      onBlur={() => {
                        const count = Number(values.participants);
                        if (!Number.isFinite(count) || count < options.minParticipants) {
                          setField('participants', options.minParticipants);
                        }
                      }}
                      {...errorProps('participants', errors.participants, 'hint')}
                    />
                    <button
                      type="button"
                      onClick={() => stepParticipants(1)}
                      className="tap-safe w-14 shrink-0 rounded-xl border border-gold/50 bg-cream text-2xl leading-none text-burgundy transition-colors hover:border-gold hover:bg-gold/15 disabled:opacity-40"
                      disabled={Number(values.participants) >= options.maxParticipants}
                      aria-label="Increase number of participants"
                    >
                      +
                    </button>
                  </div>
                </Field>

                <Field
                  id="remarks"
                  label="Any Special Request / Remarks"
                  error={errors.remarks}
                  className="sm:col-span-1 lg:col-span-2"
                >
                  <textarea
                    id="remarks"
                    name="remarks"
                    rows={2}
                    className="field-input"
                    placeholder="Enter your remarks (if any)"
                    maxLength={500}
                    value={values.remarks}
                    onChange={(event) => setField('remarks', event.target.value)}
                    {...errorProps('remarks', errors.remarks)}
                  />
                </Field>
              </div>

              {/* ------------------------------ Consent ------------------------------ */}
              <div className="mt-7 rounded-xl border border-gold/35 bg-cream/60 p-4">
                <label htmlFor="consent" className="flex cursor-pointer items-start gap-3">
                  <input
                    id="consent"
                    name="consent"
                    type="checkbox"
                    className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[#7d1018]"
                    checked={values.consent}
                    onChange={(event) => setField('consent', event.target.checked)}
                    {...errorProps('consent', errors.consent)}
                  />
                  <span className="text-[0.92rem] leading-relaxed text-ink">
                    I confirm that the information provided above is correct and I agree to receive
                    event-related communication regarding this Parayana.
                  </span>
                </label>
                {errors.consent && (
                  <p id="consent-error" className="field-error" role="alert">
                    {errors.consent}
                  </p>
                )}
              </div>

              {/* --------------------------- Submit --------------------------- */}
              {formError && (
                <p
                  className="mt-5 rounded-xl border border-[#b3261e]/40 bg-[#b3261e]/8 px-4 py-3 text-center text-sm font-medium text-[#a01d16]"
                  role="alert"
                >
                  {formError}
                </p>
              )}

              {/* Full width on phones so it stays an easy thumb target, but a
                  contained pill on wider screens - stretching it across the
                  whole card made it overpower the form. */}
              <div className="mt-7 flex justify-center">
                <button
                  type="submit"
                  className="btn btn-primary w-full sm:w-auto sm:min-w-[17rem]"
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" opacity="0.25" />
                        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                      </svg>
                      Submitting...
                    </>
                  ) : (
                    <>🪷 Submit Registration 🪷</>
                  )}
                </button>
              </div>

              <p className="mt-4 text-center text-xs leading-relaxed text-ink-soft">
                Your details are stored securely and used only for this Parayana. They are never shown
                publicly or shared with anyone outside the organising team.
              </p>
            </form>
          </div>
        </Reveal>
      </div>

      {/* ---------------------- Divine confirmation ---------------------- */}
      {confirmed && <SuccessModal registration={confirmed} onClose={() => setConfirmed(null)} />}
    </section>
  );
}
