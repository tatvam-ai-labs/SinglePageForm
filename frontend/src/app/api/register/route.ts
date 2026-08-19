/**
 * POST /api/register
 * ---------------------------------------------------------------------------
 * Thin server-side proxy in front of the Express registration API.
 *
 * Why proxy instead of calling Express directly from the browser?
 *   - the API URL (and later, any API key) stays on the server
 *   - no CORS configuration is needed for the public site
 *   - personal data travels in a POST body, never in a URL
 *
 * Validation still happens in Express: this route only forwards and relays.
 */
import { NextResponse } from 'next/server';

const BACKEND_API_URL = process.env.BACKEND_API_URL || 'http://localhost:4000';

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'Invalid request.' }, { status: 400 });
  }

  try {
    const response = await fetch(`${BACKEND_API_URL}/api/registrations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Pass the real client IP through so the API can rate-limit correctly.
        'X-Forwarded-For': request.headers.get('x-forwarded-for') ?? '',
        'User-Agent': request.headers.get('user-agent') ?? 'parayana-web',
      },
      body: JSON.stringify(payload),
      cache: 'no-store',
    });

    const body = await response.json().catch(() => ({
      ok: false,
      message: 'The registration server returned an unexpected response.',
    }));

    return NextResponse.json(body, { status: response.status });
  } catch (error) {
    console.error('[register] backend unreachable:', error);
    return NextResponse.json(
      {
        ok: false,
        message:
          'We could not reach the registration server right now. Please try again in a moment, or contact the organisers.',
      },
      { status: 502 },
    );
  }
}
