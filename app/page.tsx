import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Counter, { Particles } from '@/components/Effects';
import PricingSection from '@/components/PricingSection';
import ArticleCard from '@/components/ArticleCard';
import CtaPair, { LiveDot, LiveMark } from '@/components/CtaPair';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { CHANNELS, HOME_FAQ, LIVE_NOW } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'IPTV USA Live | Live TV Channels in the USA',
  },
  description:
    'Live TV in the USA with IPTV: 57,000+ channels live, 185,000+ movies, 49,000+ series in 4K and 8K. ABC, NBC, CBS, FOX, ESPN, NFL, NBA, UFC PPV, HBO. Free trial.',
  alternates: { canonical: 'https://iptv-usa-live.com/', languages: { en: 'https://iptv-usa-live.com/' } },
};

const digitalDelivery = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
  },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'IPTV USA Live Premium IPTV Subscription',
  description: 'Premium IPTV subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K.',
  image: 'https://iptv-usa-live.com/hero-iptv-usa-live.jpg',
  brand: { '@type': 'Brand', name: 'IPTV USA Live' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'IPTV USA Live',
  url: 'https://iptv-usa-live.com/',
  logo: 'https://iptv-usa-live.com/logo-iptv-usa-live.svg',
};

const homeBreadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://iptv-usa-live.com/' },
  ],
};

const CHANNEL_GROUPS = [
  { title: 'Local networks', channels: ['ABC', 'NBC', 'CBS', 'FOX'] },
  { title: 'Live sports in the USA', channels: ['ESPN', 'ESPN2', 'NFL Network', 'NBA TV', 'NBC Sports', 'CBS Sports', 'FOX Sports 1', 'beIN Sports', 'DAZN'] },
  { title: 'Premium movies', channels: ['HBO', 'Showtime', 'Starz', 'Cinemax', 'Paramount+'] },
  { title: 'Entertainment', channels: ['TNT', 'TBS', 'AMC', 'FX'] },
];

const WHY_LIVE = [
  ['01', 'Live, not next-day', 'The evening news at 6, the game at 8, the premiere at 9 — as it airs, on the channels you know, with a TV guide that shows what is on now and next.'],
  ['02', 'True 4K & 8K', 'Premium streams in HD, Full HD, 4K and 8K on Firestick 4K Max, Apple TV 4K, Nvidia Shield and Smart TVs.'],
  ['03', 'Every screen you own', 'One login covers Firestick, Smart TV, Android TV, Apple TV, phone, tablet, Windows and Mac — and multi-device years cover the whole household.'],
];

const REASSURANCE = [
  ['Worried it is a scam?', 'Fair question — that is exactly why the trial exists. You pay nothing first: test the real service free for 24 hours, with no card details, on your own TV. If it does not work for you, you walk away and pay nothing.'],
  ['Worried about buffering?', 'Test it in the evening, when your internet is under real load. Live TV needs a steady connection, and the trial shows you the truth on your own Wi-Fi before you spend anything.'],
  ['Worried about setup?', 'Most installs take about five minutes, and free installation help is part of the service — message us on WhatsApp and we set it up with you.'],
  ['Worried about the price?', 'Prices are printed on the plans page: Basic from $14.99 a month, Premium from $19.99. No contract, nothing renews on its own, and the trial is free.'],
];

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, organizationJsonLd, homeBreadcrumbJsonLd]} />
      {/* HERO — left-aligned black broadcast hero with channel grid */}
      <section className="relative overflow-hidden bg-ink text-white">
        <Particles />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-12 pt-14 lg:grid-cols-5 lg:pt-20">
          <div className="lg:col-span-3">
            <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.3em] text-amber">
              <LiveDot large /> On air now — live TV in the USA
            </p>
            <h1 className="mt-4 font-display text-5xl font-semibold uppercase leading-[1.02] tracking-wide sm:text-6xl lg:text-7xl">
              America&apos;s live TV, <span className="grad-text">on air now</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
              57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K — on every screen you own. ABC, NBC, CBS, FOX, ESPN, NFL Network, HBO, Showtime, Starz, NFL, NBA, UFC PPV and Champions League in one subscription. Try before you pay: test everything free for 24 hours, no card details needed. Worried about paying before you see the quality? You do not have to — test the real service, see the channels and the picture with your own eyes, and pay only when you are 100% convinced.
            </p>
            <CtaPair dark buyLabel="BUY NOW" trialLabel="START YOUR 24-HOUR FREE TRIAL" className="mt-8 max-w-sm" />
            <p className="mt-4 text-sm text-slate-400">No card details needed &nbsp;•&nbsp; Cancel anytime &nbsp;•&nbsp; Free installation help</p>
          </div>
          <div className="lg:col-span-2">
            <p className="mb-3 flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-amber">
              <LiveDot /> Channel grid — live now
            </p>
            <div className="grid grid-cols-3 gap-2.5">
              {CHANNELS.slice(0, 12).map((c) => (
                <div key={c} className="rounded-md border border-white/15 bg-white/5 px-3 py-3.5 text-center">
                  <span className="mx-auto mb-2 flex items-center justify-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-rose-400">
                    <LiveDot /> Live
                  </span>
                  <p className="font-display text-base font-semibold uppercase tracking-wide text-white">{c}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-400">ABC, NBC, CBS, FOX, ESPN, HBO and 57,000+ more channels — all in the same subscription.</p>
          </div>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 pb-14">
          <div className="relative overflow-hidden rounded-md">
            <Image
              src="/hero-iptv-usa-live.jpg"
              alt="IPTV USA Live — live TV channels in the USA in 4K"
              width={1600}
              height={900}
              className="kenburns h-64 w-full object-cover sm:h-80 lg:h-96"
              priority
            />
            <span className="scanline" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* ON AIR — horizontal schedule strip */}
      <section className="border-b-2 border-crimson/20 bg-white" aria-label="On air tonight">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <p className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.25em] text-crimson-dark">
            <LiveDot /> Tonight on live TV
          </p>
          <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
            {LIVE_NOW.map((t) => (
              <div key={t.ch + t.time} className="w-64 shrink-0 rounded-md border-l-4 border-l-crimson bg-red-50/60 px-4 py-3">
                <p className="font-display text-lg font-semibold text-crimson-dark">{t.time}</p>
                <p className="mt-0.5 text-sm font-bold text-slate-900">{t.ch}</p>
                <p className="text-sm text-slate-500">{t.show}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="bg-red-50/50">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-crimson-dark">Live TV plans</p>
          <h2 className="mt-2 text-center font-display text-4xl font-semibold uppercase tracking-wide text-ink">Pick a plan — start with a free trial</h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-slate-500">Every plan starts free for 24 hours. Buy only when you have seen it work on your own TV.</p>
          <div className="mt-10"><PricingSection /></div>
        </div>
      </section>

      {/* HOW LIVE TV WORKS — horizontal timeline */}
      <section className="mx-auto max-w-7xl px-4 py-16" aria-label="How live TV works">
        <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-crimson-dark">How it works</p>
        <h2 className="mt-2 text-center font-display text-4xl font-semibold uppercase tracking-wide text-ink">Live in three steps</h2>
        <div className="relative mt-10 grid gap-8 md:grid-cols-3">
          <div className="absolute left-0 right-0 top-6 hidden border-t-2 border-dashed border-crimson/40 md:block" aria-hidden="true" />
          {[
            ['1', 'Start the free trial', 'Message us on WhatsApp — activation takes a few minutes, no card details needed.'],
            ['2', 'Install your player app', 'Firestick, Smart TV, Android, iOS, Apple TV, Windows or Mac — follow the install guide, or ask for free help.'],
            ['3', 'Watch live tonight', 'Open the TV guide, pick a channel, and watch — 57,000+ channels, movies and series, live.'],
          ].map(([n, t, d]) => (
            <div key={t} className="relative text-center">
              <p className="relative z-10 mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-crimson font-display text-2xl font-semibold text-white">{n}</p>
              <h3 className="mt-4 font-display text-xl font-semibold uppercase tracking-wide text-ink">{t}</h3>
              <p className="mx-auto mt-2 max-w-xs leading-relaxed text-slate-500">{d}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-10 max-w-sm">
          <CtaPair buyLabel="BUY NOW" trialLabel="START YOUR 24-HOUR FREE TRIAL" />
        </div>
      </section>

      {/* CHANNELS — horizontal rows */}
      <section className="border-y border-slate-200 bg-white" aria-label="Channels">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-crimson-dark">What you can watch</p>
          <h2 className="mt-2 font-display text-4xl font-semibold uppercase tracking-wide text-ink">Every channel that matters, live</h2>
          <p className="mt-2 max-w-2xl text-slate-500">Local US networks, premium movie channels, every major sport and international channels — all in one subscription.</p>
          <div className="mt-10 space-y-6">
            {CHANNEL_GROUPS.map((g) => (
              <div key={g.title} className="flex flex-col gap-3 border-b border-slate-100 pb-6 last:border-b-0 sm:flex-row sm:items-center sm:gap-6">
                <h3 className="flex w-56 shrink-0 items-center gap-2 font-display text-lg font-semibold uppercase tracking-wide text-ink">
                  <LiveMark className="h-5 w-5 shrink-0 text-crimson" />{g.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {g.channels.filter((c) => CHANNELS.includes(c)).map((c) => (
                    <li key={c} className="rounded bg-red-50 px-3 py-1.5 text-sm font-bold text-crimson-dark">{c}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY LIVE — numbered rows */}
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-center font-display text-4xl font-semibold uppercase tracking-wide text-ink">Why IPTV USA Live</h2>
        <div className="mt-10">
          {WHY_LIVE.map(([n, t, d], i) => (
            <div key={t} className={`flex gap-5 border-t border-slate-200 py-8 first:border-t-0 first:pt-0 last:pb-0 ${i % 2 === 1 ? 'sm:flex-row-reverse sm:text-right' : ''}`}>
              <p className="font-display text-5xl font-semibold grad-text">{n}</p>
              <div>
                <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-ink">{t}</h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-slate-500">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STATS — black broadcast bar */}
      <section className="bg-ink text-white" aria-label="Service statistics">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/10 lg:grid-cols-4">
          <Counter bare value={57000} suffix="+" label="Live channels" />
          <Counter bare value={185000} suffix="+" label="Movies & series" />
          <Counter bare value={49000} suffix="+" label="Series in the library" />
          <Counter bare value={24} suffix="h" label="Free trial — no card needed" />
        </div>
      </section>

      {/* REASSURANCE — warm, honest answers to real worries */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-crimson-dark">Try before you pay</p>
        <h2 className="mx-auto mt-2 max-w-3xl text-center font-display text-3xl font-semibold uppercase leading-tight tracking-wide text-ink sm:text-4xl">Honest answers before you spend anything</h2>
        <div className="mx-auto mt-10 grid max-w-5xl gap-6 text-left sm:grid-cols-2">
          {REASSURANCE.map(([t, d]) => (
            <div key={t} className="card border-l-4 border-l-crimson p-6">
              <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-ink">{t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{d}</p>
            </div>
          ))}
        </div>
        <CtaPair dark buyLabel="BUY NOW" trialLabel="START MY FREE TRIAL" className="mx-auto mt-10 max-w-sm" />
      </section>

      {/* FAQ — single column */}
      <section className="border-t border-slate-200 bg-red-50/40">
        <div className="mx-auto max-w-3xl px-4 py-16">
          <h2 className="text-center font-display text-4xl font-semibold uppercase tracking-wide text-ink">Frequently asked questions</h2>
          <div className="mt-10 space-y-4">
            {HOME_FAQ.map((f) => (
              <details key={f.q} className="card p-5">
                <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST GUIDES — three-column cards */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-crimson-dark">Live TV guides</p>
        <h2 className="mt-2 text-center font-display text-4xl font-semibold uppercase tracking-wide text-ink">Latest live TV guides</h2>
        <p className="mt-2 text-center text-slate-500">{ARTICLES.length} guides on live TV in the USA — channels, setup, apps and fixes.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
        <p className="mt-8 text-center"><Link href="/blog" className="font-display font-semibold uppercase tracking-wide text-crimson-dark">See all guides →</Link></p>
      </section>

      {/* CLOSING CTA */}
      <section className="bg-crimson-deep px-4 py-16 text-center text-white">
        <p className="flex items-center justify-center gap-2 text-sm font-black uppercase tracking-[0.3em] text-amber"><LiveDot large /> Live now</p>
        <h2 className="mt-3 font-display text-3xl font-semibold uppercase tracking-wide sm:text-4xl">Ready to watch live tonight?</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-300">Buy now and get activated in minutes — or test everything free for 24 hours first. No card details needed for the trial.</p>
        <CtaPair dark buyLabel="BUY NOW" trialLabel="START YOUR 24-HOUR FREE TRIAL" className="mx-auto mt-6 max-w-sm" />
      </section>
    </>
  );
}
