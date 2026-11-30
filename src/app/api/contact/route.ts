import { author, briefNeeds } from '@/lib/content';

import { confirmationEmail, type Enquiry, enquiryEmail } from './email';
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Emails each project enquiry over SMTP, the same way the Ironamber site does.
// Set these in the Vercel project (Settings > Environment Variables):
//   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, and optionally CONTACT_TO.
// Resend: host smtp.resend.com, port 465, user "resend", pass = the API key.
// Gmail: host smtp.gmail.com, port 465, user = the Gmail address, pass = an app password.
const TO = process.env.CONTACT_TO || author.email;
const FROM =
  process.env.SMTP_FROM || `Minhaj Khalil <${process.env.SMTP_USER ?? ''}>`;
const PORT = Number(process.env.SMTP_PORT || 465);

const transporter = process.env.SMTP_HOST
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: PORT,
      secure: PORT === 465,
      auth: process.env.SMTP_USER
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        : undefined,
    })
  : null;

// Failed sends show up in the Vercel function logs.
function logError(...args: unknown[]) {
  // eslint-disable-next-line no-console
  console.error(...args);
}

const FALLBACK = `Your message didn't send. Please email me at ${author.email} instead.`;
const NEEDS: string[] = briefNeeds.map((n) => n.label);

// Best-effort limit per address. Instances are reused but not shared, so this slows a
// spammer down rather than stopping one.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  if (recent.size > 5000) recent.clear();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > MAX_PER_WINDOW;
}

const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

function validate(body: Record<string, unknown>): Enquiry | string {
  const e: Enquiry = {
    name: text(body.name),
    email: text(body.email),
    company: text(body.company),
    message: text(body.message),
    needs: Array.isArray(body.needs)
      ? body.needs.filter(
          (n): n is string => typeof n === 'string' && NEEDS.includes(n)
        )
      : [],
  };
  if (!e.name) return 'Please enter your name.';
  if (!e.email) return 'Please enter your email address.';
  if (!e.message) return 'Please tell me a little about the project.';
  if (e.name.length > 120 || e.company.length > 160 || e.email.length > 200)
    return 'One of the fields is too long. Please shorten it.';
  if (e.message.length > 5000)
    return 'Please keep the message under 5,000 characters.';
  // No spaces or address punctuation, so the reply-to can only be the one address typed.
  if (
    !/^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]+$/.test(
      e.email
    )
  )
    return 'Please enter a valid email address.';
  return e;
}

// A short reference such as MK-261130-K7Q2: the date, then four random characters.
function makeReference(now = new Date()) {
  const ymd = [
    now.getUTCFullYear() % 100,
    now.getUTCMonth() + 1,
    now.getUTCDate(),
  ]
    .map((n) => String(n).padStart(2, '0'))
    .join('');
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const code = Array.from(
    crypto.getRandomValues(new Uint8Array(4)),
    (b) => letters[b % letters.length]
  ).join('');
  return `MK-${ymd}-${code}`;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: FALLBACK }, { status: 400 });
  }

  // Only bots fill the hidden field. Tell them it worked and send nothing.
  if (text(body._gotcha)) {
    return NextResponse.json({
      ok: true,
      reference: makeReference(),
      confirmed: false,
    });
  }

  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (tooMany(ip)) {
    return NextResponse.json(
      {
        error: `Too many messages in a short time. Please email ${author.email}.`,
      },
      { status: 429 }
    );
  }

  const result = validate(body);
  if (typeof result === 'string') {
    return NextResponse.json({ error: result }, { status: 400 });
  }

  if (!transporter) {
    logError('Enquiry not sent: SMTP_HOST is not set.');
    return NextResponse.json({ error: FALLBACK }, { status: 500 });
  }

  const reference = makeReference();
  try {
    // replyTo lets Minhaj answer the sender straight from his inbox.
    await transporter.sendMail({
      from: FROM,
      to: TO,
      replyTo: result.email,
      ...enquiryEmail(result, reference),
    });
  } catch (err) {
    logError('Enquiry not sent: SMTP error', err);
    return NextResponse.json({ error: FALLBACK }, { status: 502 });
  }

  // The enquiry has arrived; the confirmation is a courtesy, so a failure is only logged.
  let confirmed = true;
  try {
    await transporter.sendMail({
      from: FROM,
      to: result.email,
      replyTo: TO,
      ...confirmationEmail(reference),
    });
  } catch (err) {
    confirmed = false;
    logError(`Confirmation for ${reference} not sent: SMTP error`, err);
  }

  return NextResponse.json({ ok: true, reference, confirmed });
}
