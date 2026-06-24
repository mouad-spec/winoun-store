import { NextResponse } from 'next/server';
import { z } from 'zod';

const schema = z.object({ email: z.string().email() });

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: 'Invalid email' }, { status: 422 });
    }

    // In production: add to your ESP audience (Klaviyo, Mailchimp, Resend…)
    // and trigger the welcome / 15% offer flow.

    return NextResponse.json({ ok: true, message: 'Subscribed' });
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 });
  }
}
