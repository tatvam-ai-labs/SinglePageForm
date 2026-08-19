/**
 * GET /api/event-config
 * ---------------------------------------------------------------------------
 * Relays the dropdown options and participant limits from the Express API so
 * the registration form always offers exactly what the server will accept.
 * Falls back to the values in src/lib/eventConfig.ts when the API is offline.
 */
import { NextResponse } from 'next/server';
import { eventConfig } from '@/lib/eventConfig';

const BACKEND_API_URL = process.env.BACKEND_API_URL || 'http://localhost:4000';

const FALLBACK = {
  ok: true,
  data: {
    dates: [eventConfig.eventDateISO],
    sittingOptions: eventConfig.sittingOptions,
    languageOptions: eventConfig.languageOptions,
    attendanceOptions: eventConfig.attendanceOptions,
    minParticipants: eventConfig.minParticipants,
    maxParticipants: eventConfig.maxParticipants,
    idProofRequired: eventConfig.idProofRequired,
  },
};

export async function GET() {
  try {
    const response = await fetch(`${BACKEND_API_URL}/api/event-config`, {
      // Re-check once a minute; the options rarely change during an event.
      next: { revalidate: 60 },
    });
    if (!response.ok) return NextResponse.json(FALLBACK);
    return NextResponse.json(await response.json());
  } catch {
    return NextResponse.json(FALLBACK);
  }
}
