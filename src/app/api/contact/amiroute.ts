import { NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, message } = schema.parse(body);

    if (!process.env.TO_EMAIL) {
      return NextResponse.json(
        { error: 'TO_EMAIL belum dikonfigurasi' },
        { status: 500 }
      );
    }

    // Kirim email
    await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: process.env.TO_EMAIL,
      subject: `Pesan baru dari ${name}`,
      replyTo: email,
      text: `Dari: ${name} <${email}>\n\n${message}`,
    });

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    // ZodError atau error lain
    const message =
      err?.issues?.[0]?.message ||
      err?.message ||
      'Terjadi kesalahan saat mengirim pesan';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
