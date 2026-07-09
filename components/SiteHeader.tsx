import Link from 'next/link';
import { Phone, MessageSquare } from 'lucide-react';

const nav = [
  ['Services', '/#services'], ['Areas', '/#areas'], ['Process', '/#process'], ['Quote', '/#quote']
];

export function SiteHeader() {
  return <header className="sticky top-0 z-50 border-b border-forest/10 bg-[#fbfaf6]/90 backdrop-blur-xl">
    <nav className="container-page flex h-16 items-center gap-4">
      <Link href="/" className="font-display text-xl font-bold tracking-tight text-forest">Gold Coast <span className="text-gold">Cleanouts</span></Link>
      <div className="hidden md:flex items-center gap-1 ml-6">
        {nav.map(([label, href]) => <Link key={href} className="rounded-full px-3 py-2 text-sm font-semibold text-ink/70 hover:bg-white hover:text-forest" href={href}>{label}</Link>)}
      </div>
      <div className="ml-auto flex items-center gap-2">
        <a href="sms:2038146422" className="hidden sm:inline-flex rounded-full border border-forest/15 bg-white px-3 py-2 text-sm font-bold text-forest"><MessageSquare className="mr-2 size-4"/>Text</a>
        <a href="tel:2038146422" className="btn-primary !py-2"><Phone className="size-4"/> (203) 814-6422</a>
      </div>
    </nav>
  </header>
}
