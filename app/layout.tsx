import type { Metadata } from 'next';
import './globals.css';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = {
  metadataBase: new URL('https://goldcoastcleanouts.com'),
  title: { default: 'Gold Coast Cleanouts | Premium Cleanouts in New Canaan, Greenwich & Darien', template: '%s | Gold Coast Cleanouts' },
  description: 'Premium junk removal and property cleanout services serving New Canaan, Greenwich, Darien, and Fairfield County. Same-day service available. Single item removal starting at $69.99.',
  openGraph: {
    title: 'Gold Coast Cleanouts',
    description: 'Premium cleanouts for discerning Fairfield County homeowners.',
    url: 'https://goldcoastcleanouts.com',
    siteName: 'Gold Coast Cleanouts',
    locale: 'en_US',
    type: 'website'
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
