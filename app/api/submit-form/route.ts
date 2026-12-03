// app/api/submit-form/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const { name, email, phone, message, serviceSlug, formId } = data;

    console.log('Form data:', { name, email, phone, message, serviceSlug, formId });

    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const FROM_EMAIL = process.env.FROM_EMAIL;
    const TO_EMAIL = process.env.TO_EMAIL;
    const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
    const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

    if (!RESEND_API_KEY) {
      console.error('Missing RESEND_API_KEY');
      return NextResponse.json({ error: 'Server misconfiguration: email service not configured.' }, { status: 500 });
    }

    // Initialize Resend dynamically with provided key
    const { Resend } = await import('resend');
    const resend = new Resend(RESEND_API_KEY);

    // Send email via Resend and catch any errors
    try {
      const sendResult = await resend.emails.send({
        from: FROM_EMAIL || 'onboarding@resend.dev',
        to: TO_EMAIL || 'aligoodigital@gmail.com',
        replyTo: email,
        subject: `New ${serviceSlug || 'Contact'} Inquiry from ${name}`,
        html: `
          <h2>New Inquiry</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Message:</strong> ${message.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>
          <p><strong>Service:</strong> ${serviceSlug || 'General'}</p>
          <p><strong>Form ID:</strong> ${formId}</p>
        `,
      });

      console.log('Resend response:', sendResult);
      // Some resend SDK responses may include an error field
      if ((sendResult as any)?.error) {
        console.error('Resend reported error:', (sendResult as any).error);
        return NextResponse.json({ error: 'Email service returned an error while sending.' }, { status: 500 });
      }
    } catch (err: any) {
      console.error('Resend send exception:', err?.message || err);
      return NextResponse.json({ error: `Email send failed: ${err?.message || 'unknown'}` }, { status: 500 });
    }

    // Telegram is optional — don't fail the whole request for telegram failures
    if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) {
      try {
        const telegramResponse = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: TELEGRAM_CHAT_ID,
            text: `🆕 New Inquiry!\n👤 Name: ${name}\n📧 Email: ${email}\n📞 Phone: ${phone}\n💬 Message: ${message}\n🔗 Service: ${serviceSlug || 'General'}\n📊 Form ID: ${formId}`,
          }),
        });

        const text = await telegramResponse.text().catch(() => '');
        console.log('Telegram response:', telegramResponse.status, text);
        if (!telegramResponse.ok) {
          console.warn('Telegram send failed:', telegramResponse.status, text);
        }
      } catch (err: any) {
        console.error('Telegram fetch error:', err?.message || err);
      }
    } else {
      console.log('Telegram not configured (TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID missing)');
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Full error:', error?.message || error);
    return NextResponse.json({ error: error?.message || 'Submission failed—please try again.' }, { status: 500 });
  }
}