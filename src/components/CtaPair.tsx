import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

export function LiveMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M8 5.5v13l11-6.5-11-6.5z" />
    </svg>
  );
}

export function LiveDot({ large = false }: { large?: boolean }) {
  return <span className={large ? 'live-dot-lg' : 'live-dot'} aria-hidden="true" />;
}

/**
 * Stacked Buy + Free Trial CTA pair — Buy ALWAYS on top, Trial directly
 * underneath, same width. Used by every CTA group on the site (hero,
 * pricing, footer, article CTAs, install/reseller pages). The sticky banner
 * stays trial-only. Buy uses the generic message; pass buyHref for a
 * plan-specific buy message.
 */
export default function CtaPair({
  buyLabel = 'BUY NOW',
  trialLabel = 'START YOUR 24-HOUR FREE TRIAL',
  buyHref,
  dark = false,
  className = '',
}: {
  buyLabel?: string;
  trialLabel?: string;
  buyHref?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      <a href={buyHref ?? BUY_LINK} className="btn-buy flex items-center justify-center gap-2 px-6 py-3 text-center text-sm font-bold">
        <LiveMark />
        {buyLabel}
      </a>
      <a
        href={TRIAL_LINK}
        className={`btn-trial flex items-center justify-center gap-2 px-6 py-3 text-center text-sm font-bold transition ${dark ? '' : ''}`}
      >
        <LiveDot />
        {trialLabel}
      </a>
    </div>
  );
}
