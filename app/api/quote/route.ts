import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getSupabaseAdmin } from '@/lib/supabase';

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().min(7),
  email: z.string().email().optional().or(z.literal('')),
  town: z.string().min(2),
  address: z.string().optional(),
  service: z.string().min(2),
  preferredDate: z.string().optional(),
  notes: z.string().optional()
});

async function sendEmail(lead: Record<string, string>) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return;
  const body = Object.entries(lead).map(([k, v]) => `<p><b>${k}:</b> ${v || '-'}</p>`).join('');
  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.FROM_EMAIL || 'Gold Coast Cleanouts <leads@goldcoastcleanouts.com>',
      to: ['info@goldcoastcleanouts.com'],
      reply_to: lead.email || undefined,
      subject: `New Quote Request: ${lead.service} in ${lead.town}`,
      html: `<h2>New Gold Coast Cleanouts lead</h2>${body}`
    })
  });
}

async function sendSms(lead: Record<string, string>) {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_FROM_NUMBER;
  if (!sid || !token || !from) return;
  const params = new URLSearchParams({
    From: from,
    To: '+12038146422',
    Body: `New GCC lead: ${lead.name}, ${lead.phone}, ${lead.service}, ${lead.town}.`
  });
  await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
    method: 'POST',
    headers: { Authorization: `Basic ${Buffer.from(`${sid}:${token}`).toString('base64')}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params
  });
}

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const data = Object.fromEntries(['name','phone','email','town','address','service','preferredDate','notes'].map(k => [k, String(form.get(k) || '')]));
    const lead = schema.parse(data);
    const supabase = getSupabaseAdmin();
    if (supabase) await supabase.from('leads').insert({ ...lead, status: 'New' });
    await Promise.allSettled([sendEmail(lead), sendSms(lead)]);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
