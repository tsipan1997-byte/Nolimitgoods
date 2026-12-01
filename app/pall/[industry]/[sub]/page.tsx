import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PALL_INDUSTRIES, SERIES_INFO, industryBySlug, subBySlug } from '@/lib/pall';
import { pallItems } from '@/lib/parts-server';
import PallView from '../../view';

export const dynamicParams = false;

export function generateStaticParams() {
  return PALL_INDUSTRIES.flatMap((i) => i.subs.map((s) => ({ industry: i.slug, sub: s.slug })));
}

function find(params: { industry: string; sub: string }) {
  const ind = industryBySlug(params.industry);
  const sub = ind ? subBySlug(ind, params.sub) : undefined;
  return ind && sub ? { ind, sub } : null;
}

export function generateMetadata({ params }: { params: { industry: string; sub: string } }): Metadata {
  const f = find(params);
  if (!f) return {};
  const title = `Фільтри Pall: ${f.sub.uk} — ціни й доставка в Україну | NoLimitGoods`;
  return {
    title,
    description: `${f.sub.intro} Каталожні номери Pall з цінами у фунтах і гривнях, доставка з Великої Британії.`,
    alternates: { canonical: `/pall/${f.ind.slug}/${f.sub.slug}` },
    openGraph: { title, description: f.sub.intro, type: 'website' },
  };
}

export default function Page({ params }: { params: { industry: string; sub: string } }) {
  const f = find(params);
  if (!f) notFound();
  const { ind, sub } = f;
  const all = pallItems(sub.series);
  const count = (s: string) => all.filter((i) => i.series === s).length;
  return (
    <PallView
      crumbs={[
        { href: '/pall', title: 'Pall' },
        { href: `/pall/${ind.slug}`, title: ind.uk },
        { href: `/pall/${ind.slug}/${sub.slug}`, title: sub.uk },
      ]}
      title={`Фільтри Pall: ${sub.uk.toLowerCase()}`}
      intro={sub.intro}
      points={sub.points}
      links={ind.subs.filter((s) => s.slug !== sub.slug).map((s) => ({ href: `/pall/${ind.slug}/${s.slug}`, title: s.uk }))}
      linksTitle={`Інші підвиди: ${ind.uk.toLowerCase()}`}
      series={sub.series.filter((s, i, a) => a.indexOf(s) === i && count(s) > 0).map((s) => ({ name: s, text: SERIES_INFO[s] || '', count: count(s) }))}
      items={all.slice(0, 48)}
      total={all.length}
      note={sub.series.length ? 'Лінійки підібрано за призначенням.' : undefined}
    />
  );
}
