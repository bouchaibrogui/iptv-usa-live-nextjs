import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Image from 'next/image';
import PricingSection from '@/components/PricingSection';
import CtaPair from '@/components/CtaPair';

export const metadata: Metadata = {
  title: 'About IPTV USA Live — Premium IPTV',
  description:
    'About IPTV USA Live: premium IPTV in the USA with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K. Free 24-hour trial and WhatsApp support.',
  alternates: { canonical: 'https://iptv-usa-live.com/about', languages: { en: 'https://iptv-usa-live.com/about' } },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('About', '/about')} />
      <h1 className="text-center text-4xl font-bold text-slate-900">About IPTV USA Live</h1>
      <p className="mx-auto mt-4 max-w-3xl text-center leading-relaxed text-slate-600">
        IPTV USA Live is a premium IPTV service built for viewers who want everything in one place: live TV from around the world, all major sports and a movie and series library big enough to replace several streaming apps — for a fraction of the price of cable TV.
      </p>
      <div className="mx-auto mt-8 max-w-3xl overflow-hidden rounded-2xl">
        <Image src="/hero-iptv-usa-live.jpg" alt="Movie night at home with IPTV USA Live" width={1600} height={865} className="w-full object-cover" priority />
      </div>
      <section className="mx-auto mt-12 max-w-4xl">
        <h2 className="text-2xl text-slate-900">Basic vs Premium</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead><tr className="bg-[#fff3f3] text-left text-crimson-dark"><th className="border border-slate-200 p-3">Feature</th><th className="border border-slate-200 p-3">Basic</th><th className="border border-slate-200 p-3">Premium</th></tr></thead>
            <tbody className="text-slate-600">
              <tr><td className="border border-slate-200 p-3">Live channels</td><td className="border border-slate-200 p-3">10,000+</td><td className="border border-slate-200 p-3">57,000+</td></tr>
              <tr><td className="border border-slate-200 p-3">Movies &amp; series</td><td className="border border-slate-200 p-3">80,000</td><td className="border border-slate-200 p-3">185,000</td></tr>
              <tr><td className="border border-slate-200 p-3">Quality</td><td className="border border-slate-200 p-3">HD / FHD</td><td className="border border-slate-200 p-3">HD / FHD / 4K / 8K</td></tr>
              <tr><td className="border border-slate-200 p-3">Sports &amp; PPV</td><td className="border border-slate-200 p-3">NFL / NBA / Champions League</td><td className="border border-slate-200 p-3">All sports &amp; PPV</td></tr>
              <tr><td className="border border-slate-200 p-3">Adult 18+</td><td className="border border-slate-200 p-3">No</td><td className="border border-slate-200 p-3">Optional</td></tr>
              <tr><td className="border border-slate-200 p-3">Price from</td><td className="border border-slate-200 p-3">$14.99/month</td><td className="border border-slate-200 p-3">$19.99/month</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="mt-12">
        <h2 className="text-center text-3xl font-bold text-slate-900">Choose your plan</h2>
        <div className="mt-8"><PricingSection /></div>
        <CtaPair buyLabel="BUY NOW — SUBSCRIBE" trialLabel="START MY FREE 24-HOUR TRIAL" className="mx-auto mt-8 max-w-sm" />
      </section>
    </div>
  );
}
