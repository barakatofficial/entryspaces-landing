import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, topic, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
    }

    await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || 'Entryspaces Contact <noreply@entryspaces.co>',
      to: process.env.CONTACT_TO_EMAIL!,
      replyTo: email,
      subject: `[Contact] ${topic || 'General enquiry'} — ${name}`,
      html: `
        <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#0d0d0d;">
          <h2 style="margin:0 0 24px;font-size:20px;font-weight:700;">New contact form submission</h2>
          <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
            <tr><td style="padding:10px 0;border-bottom:1px solid #e8e8e8;font-size:13px;color:rgba(0,0,0,0.45);width:100px;">Name</td><td style="padding:10px 0;border-bottom:1px solid #e8e8e8;font-size:14px;">${name}</td></tr>
            <tr><td style="padding:10px 0;border-bottom:1px solid #e8e8e8;font-size:13px;color:rgba(0,0,0,0.45);">Email</td><td style="padding:10px 0;border-bottom:1px solid #e8e8e8;font-size:14px;"><a href="mailto:${email}" style="color:#5e6ad2;">${email}</a></td></tr>
            <tr><td style="padding:10px 0;border-bottom:1px solid #e8e8e8;font-size:13px;color:rgba(0,0,0,0.45);">Topic</td><td style="padding:10px 0;border-bottom:1px solid #e8e8e8;font-size:14px;">${topic || '—'}</td></tr>
          </table>
          <div style="background:#f7f5f2;border-radius:8px;padding:20px 24px;">
            <p style="margin:0;font-size:14px;line-height:1.7;white-space:pre-wrap;">${message}</p>
          </div>
          <p style="margin:24px 0 0;font-size:12px;color:rgba(0,0,0,0.35);">Sent via the Entryspaces contact form — reply directly to this email to respond to ${name}.</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[contact]', err);
    return NextResponse.json({ error: 'Failed to send message.' }, { status: 500 });
  }
}
