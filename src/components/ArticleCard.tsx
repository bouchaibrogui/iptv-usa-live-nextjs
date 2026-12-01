import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/lib/articles';
import { LiveDot } from '@/components/CtaPair';

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="card flex gap-4 overflow-hidden p-3 transition hover:border-crimson/60 sm:gap-5 sm:p-4">
      <Link href={`/blog/${article.slug}`} className="relative block w-32 shrink-0 overflow-hidden rounded-md sm:w-44" aria-label={article.title}>
        <Image src={article.image} alt={article.title} width={352} height={198} loading="lazy" className="h-full w-full object-cover" />
        <span className="absolute left-2 top-2 flex items-center gap-1 rounded bg-crimson px-1.5 py-0.5 text-[10px] font-black uppercase text-white">
          <LiveDot /> Live
        </span>
      </Link>
      <div className="min-w-0 py-1">
        <p className="text-xs font-black uppercase tracking-wider text-crimson-dark">{article.keyword || 'IPTV'}</p>
        <h3 className="mt-1 font-display text-base font-semibold leading-snug text-ink sm:text-lg">
          <Link href={`/blog/${article.slug}`} className="hover:text-crimson-dark">{article.title}</Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-slate-500">{article.metaDescription}</p>
        <Link href={`/blog/${article.slug}`} className="mt-2 inline-block text-sm font-bold text-crimson-dark">
          Read the guide →
        </Link>
      </div>
    </article>
  );
}
