/**
 * Small form primitives shared by the registration card: a labelled wrapper
 * with inline error/hint rendering, and a gold "required" marker.
 *
 * Errors are announced politely to screen readers and the input is tied to its
 * message through aria-describedby, so the form is usable without sight.
 */
import type { ReactNode } from 'react';

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}

export function Field({ id, label, required, error, hint, className = '', children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
        {required && (
          <span className="req" aria-hidden="true">
            *
          </span>
        )}
        {required && <span className="sr-only"> (required)</span>}
      </label>

      {children}

      {error && (
        <p id={`${id}-error`} className="field-error" role="alert">
          <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
            <path d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 3.4a.9.9 0 0 1 .9.9v4.6a.9.9 0 1 1-1.8 0V6.3a.9.9 0 0 1 .9-.9Zm0 8.1a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
          </svg>
          {error}
        </p>
      )}

      {!error && hint && (
        <p id={`${id}-hint`} className="field-hint">
          {hint}
        </p>
      )}
    </div>
  );
}

/** aria props every input needs so its error message is announced. */
export const errorProps = (id: string, error?: string, hint?: string) => ({
  'aria-invalid': error ? true : undefined,
  'aria-describedby': error ? `${id}-error` : hint ? `${id}-hint` : undefined,
});
