import Link from 'next/link';

export function SiteFooter() {
  return <footer className="border-t border-forest/10 bg-forestDark text-white">
    <div className="container-page grid gap-8 py-10 md:grid-cols-3">
      <div><p className="font-display text-2xl font-bold">Gold Coast <span className="text-gold">Cleanouts</span></p><p className="mt-3 text-sm text-white/65">Premium cleanouts for New Canaan, Greenwich, Darien, and Fairfield County.</p></div>
      <div className="text-sm text-white/70"><p className="font-bold text-white">Contact</p><p className="mt-2"><a href="tel:2038146422">(203) 814-6422</a></p><p><a href="mailto:info@goldcoastcleanouts.com">info@goldcoastcleanouts.com</a></p><p>New Canaan, CT</p><p>Open daily 9 AM–6 PM</p></div>
      <div className="flex flex-wrap items-start gap-2 text-sm"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/cookies">Cookies</Link><Link href="/accessibility">Accessibility</Link></div>
    </div>
  </footer>
}
