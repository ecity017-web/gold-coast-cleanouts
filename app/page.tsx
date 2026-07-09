import Image from 'next/image';
import { ArrowRight, BadgeCheck, Clock, DollarSign, Shield, Sparkles, Star, Truck } from 'lucide-react';
import { QuoteForm } from '@/components/QuoteForm';

const towns = ['New Canaan','Greenwich','Old Greenwich','Darien','Stamford','Norwalk','Westport','Fairfield','Ridgefield'];
const services = [
  ['Estate Cleanouts','Respectful, organized cleanouts for inherited homes and sensitive transitions.'],
  ['Garage & Basement Cleanouts','We clear years of buildup and leave usable space behind.'],
  ['Furniture & Appliance Removal','Single items or full rooms, removed carefully from your property.'],
  ['Construction Debris','Clean removal of non-hazardous renovation and project debris.'],
  ['Storage Unit Cleanouts','Fast, efficient cleanouts for units, lockers, and overflow spaces.'],
  ['Donation & Recycling','We prioritize responsible disposal whenever possible.']
];
const steps = [['01','Reach Out','Call, text, or submit the form. Same-day options are available.'],['02','We Assess','Send photos or schedule a walkthrough for a clear estimate.'],['03','We Clear','Our team arrives on time and protects your property while working.'],['04','You Reclaim','The space is cleared, swept, and ready for what comes next.']];

export default function Home() {
  return <main>
    <section className="hero-grid relative overflow-hidden border-b border-forest/10 bg-cream py-20 md:py-28">
      <div className="absolute left-0 top-0 h-full w-1.5 bg-gold" />
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow">New Canaan • Greenwich • Darien</p>
          <h1 className="mt-4 font-display text-5xl font-bold leading-[1.02] text-forest md:text-7xl">Premium cleanouts without the premium headache.</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-ink/70">Gold Coast Cleanouts provides careful junk removal and property cleanout services for discerning Fairfield County homeowners. Same-day service available.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row"><a href="tel:2038146422" className="btn-primary">Call Now <ArrowRight className="size-4"/></a><a href="#quote" className="btn-secondary">Get a Free Estimate</a></div>
          <div className="mt-8 grid grid-cols-3 gap-3 max-w-xl">
            <div className="rounded-2xl bg-white p-4 shadow-sm"><p className="font-display text-3xl font-bold text-forest">90+</p><p className="text-xs font-semibold text-ink/55">5-star jobs</p></div>
            <div className="rounded-2xl bg-white p-4 shadow-sm"><p className="font-display text-3xl font-bold text-forest">$69.99</p><p className="text-xs font-semibold text-ink/55">single item from</p></div>
            <div className="rounded-2xl bg-white p-4 shadow-sm"><p className="font-display text-3xl font-bold text-forest">Today</p><p className="text-xs font-semibold text-ink/55">emergency service</p></div>
          </div>
        </div>
        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] border border-forest/10 bg-white p-3 shadow-luxe">
            <Image priority src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1400&auto=format&fit=crop" alt="Clean luxury home exterior" width={900} height={720} className="h-[520px] w-full rounded-[1.5rem] object-cover" />
          </div>
          <div className="absolute -bottom-6 -left-4 rounded-3xl border border-gold/30 bg-white p-5 shadow-gold"><div className="flex gap-1 text-gold">{Array.from({length:5}).map((_,i)=><Star key={i} className="size-4 fill-current" />)}</div><p className="mt-2 font-bold text-forest">Trusted across Fairfield County</p><p className="text-sm text-ink/60">Clean, discreet, insured service.</p></div>
        </div>
      </div>
    </section>

    <section id="services" className="py-20"><div className="container-page"><p className="eyebrow">Services</p><h2 className="mt-3 max-w-3xl font-display text-4xl font-bold text-forest md:text-5xl">Cleanouts handled with care, speed, and discretion.</h2><div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{services.map(([t,d])=><div key={t} className="lift rounded-3xl border border-forest/10 bg-white p-7"><Sparkles className="mb-5 size-9 rounded-xl bg-gold/10 p-2 text-gold"/><h3 className="font-display text-2xl font-bold text-forest">{t}</h3><p className="mt-3 leading-7 text-ink/65">{d}</p></div>)}</div></div></section>

    <section id="areas" className="border-y border-forest/10 bg-forest py-20 text-white"><div className="container-page grid gap-10 lg:grid-cols-2"><div><p className="eyebrow">Service Areas</p><h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">Built for the Gold Coast of Connecticut.</h2><p className="mt-5 text-lg leading-8 text-white/70">Serving New Canaan, Greenwich, Darien, and surrounding Fairfield County towns with premium cleanout service.</p></div><div className="grid gap-3 sm:grid-cols-2">{towns.map(t=><div key={t} className="rounded-2xl border border-white/10 bg-white/7 p-4 font-bold"><BadgeCheck className="mr-2 inline size-5 text-gold"/>{t}</div>)}</div></div></section>

    <section id="process" className="py-20"><div className="container-page"><div className="text-center"><p className="eyebrow">Process</p><h2 className="mt-3 font-display text-4xl font-bold text-forest md:text-5xl">Simple from first call to final haul.</h2></div><div className="mt-12 grid gap-6 md:grid-cols-4">{steps.map(([n,t,d])=><div key={n} className="rounded-3xl border border-forest/10 bg-white p-6"><div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-forest font-display font-bold text-white">{n}</div><h3 className="font-display text-2xl font-bold text-forest">{t}</h3><p className="mt-3 text-sm leading-6 text-ink/65">{d}</p></div>)}</div></div></section>

    <section className="bg-cream py-14"><div className="container-page grid gap-4 md:grid-cols-4"><div className="flex gap-3 rounded-2xl bg-white p-5"><Shield className="text-gold"/><span className="font-bold text-forest">Fully insured team</span></div><div className="flex gap-3 rounded-2xl bg-white p-5"><Clock className="text-gold"/><span className="font-bold text-forest">Same-day available</span></div><div className="flex gap-3 rounded-2xl bg-white p-5"><DollarSign className="text-gold"/><span className="font-bold text-forest">No hidden fees</span></div><div className="flex gap-3 rounded-2xl bg-white p-5"><Truck className="text-gold"/><span className="font-bold text-forest">Careful removal</span></div></div></section>

    <section id="quote" className="py-20"><div className="container-page grid gap-10 lg:grid-cols-2"><div><p className="eyebrow">Free Estimate</p><h2 className="mt-3 font-display text-4xl font-bold text-forest md:text-5xl">Tell us what needs to go.</h2><p className="mt-5 text-lg leading-8 text-ink/70">Submit the details and photos. We’ll respond quickly by phone, text, or email. For immediate help, call or text <a className="font-bold text-forest" href="tel:2038146422">(203) 814-6422</a>.</p><div className="gold-line mt-8 h-px" /></div><QuoteForm /></div></section>
  </main>
}
