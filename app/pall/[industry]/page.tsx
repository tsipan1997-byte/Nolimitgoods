import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PALL_INDUSTRIES, SERIES_INFO, industryBySlug, industrySeries } from '@/lib/pall';
import { pallItems } from '@/lib/parts-server';
import PallView from '../view';

export const dynamicParams = false;

export function generateStaticParams() {
  return PALL_INDUSTRIES.map((i) => ({ industry: i.slug }));
}

export function generateMetadata({ params }: { params: { industry: string } }): Metadata {
  const ind = industryBySlug(params.industry);
  if (!ind) return {};
  const title = `Фільтри Pall: ${ind.uk} — ціни й доставка в Україну | NoLimitGoods`;
  return {
    title,
    description: `${ind.intro} Каталожні номери Pall з цінами у фунтах і гривнях.`,
    alternates: { canonical: `/pall/${ind.slug}` },
    openGraph: { title, description: ind.intro, type: 'website' },
  };
}

export default function Page({ params }: { params: { industry: string } }) {
  const ind = industryBySlug(params.industry);
  if (!ind) notFound();
  const series = industrySeries(ind);
  const all = pallItems(series);
  const count = (s: string) => all.filter((i) => i.series === s).length;
  return (
    <PallView
      crumbs={[{ href: '/pall', title: 'Pall' }, { href: `/pall/${ind.slug}`, title: ind.uk }]}
      title={`Фільтри Pall: ${ind.uk.toLowerCase()}`}
      intro={ind.intro}
      links={ind.subs.map((s) => ({ href: `/pall/${ind.slug}/${s.slug}`, title: s.uk, text: s.intro }))}
      linksTitle="Підвиди"
      series={series.filter((s) => count(s) > 0).map((s) => ({ name: s, text: SERIES_INFO[s] || '', count: count(s) }))}
      items={all.slice(0, 48)}
      total={all.length}
      note={series.length ? 'Лінійки підібрано за призначенням.' : undefined}
    />
  );
}
