import { getSupabaseAdmin } from '@/lib/supabase';

export default async function LeadsPage() {
  const supabase = getSupabaseAdmin();
  const { data: leads } = supabase ? await supabase.from('leads').select('*').order('created_at', { ascending: false }).limit(100) : { data: [] };
  return <main className="container-page min-h-screen py-12"><h1 className="font-display text-4xl font-bold text-forest">Lead Dashboard</h1><p className="mt-2 text-ink/60">Protect this route with Vercel password protection or add auth before public launch.</p><div className="mt-8 overflow-x-auto rounded-2xl border bg-white"><table className="w-full text-left text-sm"><thead className="bg-cream"><tr>{['Created','Name','Phone','Town','Service','Status'].map(h=><th key={h} className="p-3">{h}</th>)}</tr></thead><tbody>{leads?.map((l:any)=><tr key={l.id} className="border-t"><td className="p-3">{new Date(l.created_at).toLocaleString()}</td><td className="p-3 font-bold">{l.name}</td><td className="p-3">{l.phone}</td><td className="p-3">{l.town}</td><td className="p-3">{l.service}</td><td className="p-3">{l.status}</td></tr>)}{!leads?.length && <tr><td className="p-3" colSpan={6}>No leads yet, or Supabase is not configured.</td></tr>}</tbody></table></div></main>
}
