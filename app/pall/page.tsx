import type { Metadata } from 'next';
import { PALL_INDUSTRIES } from '@/lib/pall';
import { allParts } from '@/lib/parts-server';
import PallView from './view';

const TITLE = 'Фільтри Pall з доставкою в Україну — каталожні номери й ціни | NoLimitGoods';
const DESC = 'Оригінальні фільтри Pall з Великої Британії: енергетика, нафта й газ, хімія, харчова промисловість, промисловість, авіація. Ціни у фунтах і гривнях, доставка в Україну.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: '/pall' },
  openGraph: { title: TITLE, description: DESC, type: 'website' },
};

export default function Page() {
  const pall = allParts().filter((i) => i.brand === 'Pall');
  const items = [...pall].sort((a, b) => a.supplierPrice - b.supplierPrice).slice(0, 24);
  return (
    <PallView
      crumbs={[{ href: '/pall', title: 'Pall' }]}
      title="Фільтри Pall з доставкою в Україну"
      intro="Оригінальні фільтроелементи й картриджі Pall Corporation для енергетики, нафтогазу, хімії, харчової промисловості, заводів і техніки. Купуємо у Великій Британії та доставляємо в Україну з документами."
      links={PALL_INDUSTRIES.map((i) => ({ href: `/pall/${i.slug}`, title: i.uk, text: i.short }))}
      linksTitle="Напрями"
      items={items}
      total={pall.length}
    />
  );
}
