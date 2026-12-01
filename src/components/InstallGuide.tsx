'use client';

import { useState } from 'react';
import { DEVICES, waLink } from '@/lib/site';
import CtaPair, { LiveMark } from '@/components/CtaPair';

export default function InstallGuide() {
  const [selected, setSelected] = useState(DEVICES[0]);
  return (
    <>
      <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Choose your device">
        {DEVICES.map((d) => (
          <button
            key={d.id}
            role="tab"
            aria-selected={selected.id === d.id}
            onClick={() => setSelected(d)}
            className={`rounded px-4 py-2 text-sm font-bold ${selected.id === d.id ? 'bg-ink text-white' : 'border-2 border-ink/15 text-slate-600 hover:border-ink/40'}`}
          >
            {d.name}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-8 max-w-3xl">
        <section className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm" aria-label="Step-by-step guide">
          <div className="bg-ink px-6 py-4 text-white">
            <p className="text-xs font-black uppercase tracking-widest text-amber">Recommended app: {selected.app}</p>
            <h2 className="mt-1 font-display text-2xl font-semibold uppercase tracking-wide">{selected.name}</h2>
            <p className="mt-1 text-sm text-slate-300">{selected.note}</p>
          </div>
          <div className="p-6">
            <ol className="space-y-3">
              {selected.steps.map((s, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-crimson font-display text-base font-semibold text-white">{i + 1}</span>
                  <span className="pt-1 text-sm leading-relaxed text-slate-700">{s}</span>
                </li>
              ))}
            </ol>
            <CtaPair buyLabel="BUY NOW — SUBSCRIBE" trialLabel="START 24H FREE TRIAL — NO CARD NEEDED" className="mx-auto mt-6 max-w-sm" />
            <p className="mt-4 text-center text-sm text-slate-500">
              Need free help installing?{' '}
              <a href={waLink('hello iptv-usa-live.com, please help me install IPTV on my ' + selected.name + '.')} className="font-bold text-crimson-dark">
                Message us on WhatsApp →
              </a>
            </p>
          </div>
        </section>
      </div>

      <section className="mt-14">
        <h2 className="text-center font-display text-3xl font-semibold uppercase tracking-wide text-ink">Installation — easier than ever</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ['Free remote installation', 'Send your MAC address or device IP — we set everything up for you in a few minutes.'],
            ['Works on all devices', 'Firestick, Smart TV, Android, iOS, MAG, Enigma2, Windows, Mac, Roku — all supported.'],
            ['WhatsApp support', 'Stuck on a step? Send a message and we help you through it, including free remote installation.'],
          ].map(([t, d], i) => (
            <div key={t} className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
              <p className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
                <LiveMark className="h-5 w-5 shrink-0 text-crimson" />
                <span className="text-crimson">0{i + 1}</span> {t}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
