import { NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';

// Inisialisasi Resend (Node.js runtime, jangan di edge)
const resend = new Resend(process.env.RESEND_API_KEY);

// Schema server-side (ketat)
const contactSchemaServer = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(80, 'Name is too long'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email')
    .max(120, 'Email is too long'),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters')
    .max(2000, 'Message is too long'),
  hp: z.string().optional().default(''), // honeypot
});

// Pola spam sederhana
const blockedPatterns = [/https?:\/\//i, /viagra|casino|bet|porn/i];

// Rate limit in-memory (dev/demo). Untuk production gunakan Redis/Upstash.
const WINDOW_MS = 60_000;
const MAX_REQ = 5;
const bucket = new Map<string, { count: number; start: number }>();

function rateLimited(ip: string) {
  const now = Date.now();
  const entry = bucket.get(ip);
  if (!entry) {
    bucket.set(ip, { count: 1, start: now });
    return false;
  }
  if (now - entry.start > WINDOW_MS) {
    bucket.set(ip, { count: 1, start: now });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQ;
}

export async function POST(req: Request) {
  try {
    // Rate limit per IP
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '0.0.0.0';
    if (rateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    // Validasi payload
    const body = await req.json().catch(() => ({}));
    const parsed = contactSchemaServer.safeParse(body);
    if (!parsed.success) {
      const msg = parsed.error.issues?.[0]?.message || 'Invalid payload';
      return NextResponse.json({ error: msg }, { status: 400 });
    }

    const { name, email, message, hp } = parsed.data;

    // Honeypot bot check
    if (hp && hp.trim().length > 0) {
      return NextResponse.json({ error: 'Rejected.' }, { status: 400 });
    }

    if (blockedPatterns.some((r) => r.test(message))) {
      return NextResponse.json(
        { error: 'Message contains blocked content.' },
        { status: 400 }
      );
    }

    // Kirim email via Resend
    const from =
      process.env.CONTACT_FROM || 'Contact Form <no-reply@example.com>';
    const to = process.env.CONTACT_TO || '';
    if (!process.env.RESEND_API_KEY || !to) {
      return NextResponse.json(
        {
          error:
            'Email service is not configured. Please set RESEND_API_KEY and CONTACT_TO.',
        },
        { status: 500 }
      );
    }

    const subject = `New message from ${name}`;
    const html = renderHtmlEmail({ name, email, message });
    const text = renderTextEmail({ name, email, message });

    const { error } = await resend.emails.send({
      from,
      to,
      subject,
      html,
      text,
      replyTo: email,
    });

    if (error) {
      console.error('RESEND_SEND_ERROR:', error);
      return NextResponse.json(
        {
          error:
            'Unable to send message at the moment. Please try again shortly.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { ok: true, message: 'Message delivered.' },
      { status: 200 }
    );
  } catch (e) {
    console.error('CONTACT_API_ERROR:', e);
    return NextResponse.json(
      {
        error:
          'An unexpected error occurred. Kindly try again in a few moments.',
      },
      { status: 500 }
    );
  }
}

function renderHtmlEmail({
  name,
  email,
  message,
}: {
  name: string;
  email: string;
  message: string;
}) {
  const esc = escapeHtml;
  return `
<div style="font-family:Inter,Arial,Helvetica,sans-serif;line-height:1.6;color:#0b1020">
<h2 style="margin:0 0 12px">New Contact Message</h2>
<table style="border-collapse:collapse">
<tr><td style="padding:4px 0"><b>Name:</b></td><td style="padding:4px 0">${esc(name)}</td></tr>
<tr><td style="padding:4px 0"><b>Email:</b></td><td style="padding:4px 0">${esc(email)}</td></tr>
</table>
<div style="margin-top:12px"><b>Message:</b></div>
<div style="white-space:pre-wrap;border:1px solid #e5e7eb;border-radius:8px;padding:12px;margin-top:6px;background:#fafafa">
${esc(message)}
</div>
</div>
`;
}

function renderTextEmail({
  name,
  email,
  message,
}: {
  name: string;
  email: string;
  message: string;
}) {
  return `New Contact Message

Name: ${name}
Email: ${email}

Message:
${message}
`;
}

function escapeHtml(input: string) {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}
