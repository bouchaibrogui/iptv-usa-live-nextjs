import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd, { orgJsonLd, websiteJsonLd } from '@/components/JsonLd';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://iptv-usa-live.com'),
  title: {
    default: 'IPTV USA Live | Live TV Channels in the USA',
    template: '%s | IPTV USA Live',
  },
  description:
    'Live TV in the USA: 57,000+ live channels, 185,000+ movies, 49,000+ series in 4K and 8K. ABC, NBC, CBS, FOX, ESPN, NFL, NBA, UFC PPV, HBO, Showtime, Starz. Free 24-hour trial.',
  keywords: ['iptv usa live', 'live tv usa iptv', 'live tv channels iptv usa', 'iptv live streaming usa', 'iptv free trial', 'live tv iptv usa'],
  alternates: {
    canonical: 'https://iptv-usa-live.com/',
    languages: { en: 'https://iptv-usa-live.com/' },
  },
  openGraph: {
    type: 'website',
    url: 'https://iptv-usa-live.com/',
    siteName: 'IPTV USA Live',
    title: 'IPTV USA Live | Live TV Channels in the USA',
    description: '57,000+ live channels, 185,000+ movies, 49,000+ series in 4K and 8K. ABC, NBC, CBS, FOX, ESPN, NFL, NBA, UFC PPV, HBO. Free 24-hour trial.',
    images: [{ url: '/hero-iptv-usa-live.jpg', width: 1600, height: 900, alt: 'Watch live TV in the USA with IPTV USA Live' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IPTV USA Live | Live TV Channels in the USA',
    description: '57,000+ live channels, 185,000+ movies, 49,000+ series in 4K and 8K. Free 24-hour trial.',
    images: ['/hero-iptv-usa-live.jpg'],
  },
  icons: { icon: [{ url: '/favicon.ico' }, { url: '/logo-iptv-usa-live.svg', type: 'image/svg+xml' }], apple: '/logo-iptv-usa-live.svg' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={[orgJsonLd(), websiteJsonLd()]} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
