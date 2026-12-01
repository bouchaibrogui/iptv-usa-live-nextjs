'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BUY_LINK, CHANNELS, TRIAL_LINK } from '@/lib/site';
import { LiveDot, LiveMark } from '@/components/CtaPair';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/plans', label: 'Plans' },
  { href: '/install', label: 'Install' },
  { href: '/reseller', label: 'Reseller' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

const TICKER = [...CHANNELS, 'ABC', 'NBC', 'CBS', 'FOX', 'ESPN'];

function HeaderCtas({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex w-44 flex-col gap-1.5">
      <a href={BUY_LINK} onClick={onNavigate} className="btn-buy flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold sm:text-sm">
        <LiveMark className="h-3.5 w-3.5" />
        BUY NOW
      </a>
      <a
        href={TRIAL_LINK}
        onClick={onNavigate}
        className="btn-trial flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold sm:text-sm"
      >
        <LiveDot />
        FREE TRIAL
      </a>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Sticky banner — trial-only (a banner, not a CTA group). */}
      <a
        href={TRIAL_LINK}
        className="flex items-center justify-center gap-2 bg-ink px-4 py-2 text-center text-xs font-bold tracking-wide text-white sm:text-sm"
      >
        <LiveDot />
        TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold text-amber">Try it free. Pay only when you&apos;re 100% convinced.</span>
      </a>
      {/* Live ticker — channel names scrolling under the banner */}
      <div className="overflow-hidden border-y border-crimson/40 bg-crimson-deep py-1.5" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((dup) => (
            <span key={dup} className="flex items-center">
              {TICKER.map((c) => (
                <span key={`${dup}-${c}`} className="mx-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/85">
                  <span className="live-dot" /> {c} — LIVE
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <div className="border-b-2 border-crimson/30 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5">
          <Link href="/" className="flex items-center gap-2.5" aria-label="IPTV USA Live home">
            <Image src="/logo-iptv-usa-live.svg" alt="IPTV USA Live logo" width={210} height={44} className="h-11 w-auto" priority />
          </Link>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`font-display text-base font-semibold uppercase tracking-wider ${pathname === n.href ? 'text-crimson-dark' : 'text-slate-700 hover:text-crimson'}`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="hidden sm:block">
            <HeaderCtas />
          </div>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-md border-2 border-crimson/30 px-3 py-2 font-bold text-crimson-dark lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            ☰
          </button>
        </div>
        {open && (
          <nav className="border-t-2 border-crimson/20 bg-ink px-4 py-4 lg:hidden" aria-label="Mobile navigation">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2 font-display text-lg font-semibold uppercase tracking-wider text-white">
                {n.label}
              </Link>
            ))}
            <div className="mt-3">
              <HeaderCtas onNavigate={() => setOpen(false)} />
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
