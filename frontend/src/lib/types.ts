/** Shape of the registration payload sent to the API. */
export interface RegistrationPayload {
  fullName: string;
  trustName: string;
  memberReference: string;
  mobile: string;
  eventDate: string;
  sittingPreference: string;
  language: string;
  idReference: string;
  attendanceConfirmation: string;
  participants: number | string;
  remarks: string;
  consent: boolean;
  /** Honeypot - must stay empty. */
  website?: string;
}

/** Confirmed registration returned by the API. */
export interface RegistrationRecord {
  registrationId: string;
  fullName: string;
  mobile: string;
  eventDate: string;
  sittingPreference: string;
  language: string;
  participants: number;
  attendanceConfirmation: string;
}

/** Dropdown options + limits, served by GET /api/event-config. */
export interface RemoteEventConfig {
  dates: string[];
  sittingOptions: string[];
  languageOptions: string[];
  attendanceOptions: string[];
  minParticipants: number;
  maxParticipants: number;
  idProofRequired: boolean;
}

export type FieldErrors = Partial<Record<keyof RegistrationPayload, string>>;

export interface ApiResponse<T> {
  ok: boolean;
  message?: string;
  data?: T;
  errors?: Record<string, string>;
}
