import type { Metadata } from 'next';
import Header from '../components/header';
import InteractiveDiagram from '../components/interactive-diagram';
import RFQSection from '../components/rfq-section';
import Footer from '../components/footer';
import FloatingContact from '../components/floating-contact';
import QuoteCart from '../components/quote-cart';

const TITLE = 'Схема двигуна з цінами на запчастини | NoLimitGoods';
const DESC = 'Інтерактивна схема двигуна: оберіть вузол і дізнайтеся ціну запчастини з доставкою з Великої Британії в Україну.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: '/skhema-dvyhuna' },
  openGraph: { title: TITLE, description: DESC, type: 'website' },
};

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <Header />
      <InteractiveDiagram />
      <RFQSection />
      <Footer />
      <FloatingContact />
      <QuoteCart />
    </div>
  );
}
