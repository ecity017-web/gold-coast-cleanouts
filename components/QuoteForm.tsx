'use client';
import { useState } from 'react';

const services = ['Junk Removal','Estate Cleanouts','Garage Cleanouts','Basement Cleanouts','Attic Cleanouts','Office Cleanouts','Commercial Cleanouts','Furniture Removal','Appliance Removal','Construction Debris Removal','Storage Unit Cleanouts','Foreclosure Cleanouts','Donation Pickup','Recycling'];

export function QuoteForm() {
  const [status, setStatus] = useState<'idle'|'sending'|'success'|'error'>('idle');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setStatus('sending');
    const res = await fetch('/api/quote', { method: 'POST', body: new FormData(e.currentTarget) });
    setStatus(res.ok ? 'success' : 'error');
    if (res.ok) e.currentTarget.reset();
  }
  return <form onSubmit={submit} className="rounded-3xl border border-forest/10 bg-white p-6 shadow-luxe md:p-8">
    <div className="grid gap-4 md:grid-cols-2">
      <input className="input" name="name" placeholder="Full name" required />
      <input className="input" name="phone" placeholder="Phone number" required />
      <input className="input" name="email" type="email" placeholder="Email address" />
      <input className="input" name="town" placeholder="Town" required />
      <input className="input md:col-span-2" name="address" placeholder="Property address" />
      <select className="input" name="service" required defaultValue=""><option value="" disabled>Service needed</option>{services.map(s=><option key={s}>{s}</option>)}</select>
      <input className="input" name="preferredDate" type="date" />
      <input className="input md:col-span-2" name="photos" type="file" accept="image/*" multiple />
      <textarea className="input md:col-span-2 min-h-32" name="notes" placeholder="Tell us what needs to be removed, approximate amount, stairs, access, urgency, etc." />
    </div>
    <button disabled={status==='sending'} className="btn-primary mt-5 w-full">{status==='sending' ? 'Sending...' : 'Request My Free Estimate'}</button>
    {status==='success' && <p className="mt-4 rounded-xl bg-green-50 p-3 text-sm font-semibold text-forest">Request sent. We’ll contact you shortly.</p>}
    {status==='error' && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">Something went wrong. Please call or text (203) 814-6422.</p>}
  </form>
}
