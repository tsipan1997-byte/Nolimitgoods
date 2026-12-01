'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronRight, ArrowRight, Factory } from 'lucide-react';
import Header from '../components/header';
import Footer from '../components/footer';
import FloatingContact from '../components/floating-contact';
import QuoteCart from '../components/quote-cart';
import ProductCard from '../components/product-card';
import RFQSection from '../components/rfq-section';
import type { CatalogItem } from '@/lib/catalog';
import { loadRates, type Rates } from '@/lib/pricing';

export interface PallLink {
  href: string;
  title: string;
  text?: string;
}

export interface PallViewProps {
  crumbs: PallLink[];
  title: string;
  intro: string;
  points?: string[];
  links?: PallLink[];
  linksTitle?: string;
  series?: { name: string; text: string; count: number }[];
  items: CatalogItem[];
  total: number;
  note?: string;
}

export default function PallView({ crumbs, title, intro, points, links, linksTitle, series, items, total, note }: PallViewProps) {
  const [rates, setRates] = useState<Rates | null>(null);
  useEffect(() => {
    loadRates().then(setRates);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Header />

      <section className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10">
          <nav className="flex flex-wrap items-center gap-1 text-xs text-slate-500 mb-4">
            <Link href="/" className="hover:text-slate-900">Головна</Link>
            {crumbs.map((c, i) => (
              <React.Fragment key={c.href}>
                <ChevronRight className="w-3 h-3" />
                {i < crumbs.length - 1 ? (
                  <Link href={c.href} className="hover:text-slate-900">{c.title}</Link>
                ) : (
                  <span className="text-slate-700">{c.title}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-bold uppercase tracking-wider">
            <Factory className="w-3.5 h-3.5" /> Pall Corporation
          </div>
          <h1 className="mt-3 text-3xl md:text-5xl font-black tracking-tight">{title}</h1>
          <p className="mt-4 max-w-3xl text-slate-600 text-base sm:text-lg">{intro}</p>
          {points && points.length > 0 && (
            <ul className="mt-5 grid sm:grid-cols-2 gap-2 max-w-3xl">
              {points.map((p) => (
                <li key={p} className="flex gap-2 text-sm text-slate-700">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-600 shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {links && links.length > 0 && (
        <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10">
          {linksTitle && <h2 className="text-2xl font-black mb-5">{linksTitle}</h2>}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="group p-5 rounded-2xl border border-slate-200 bg-white hover:border-red-500 transition-colors">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-black">{l.title}</h3>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-red-600" />
                </div>
                {l.text && <p className="text-sm text-slate-500 mt-1">{l.text}</p>}
              </Link>
            ))}
          </div>
        </section>
      )}

      {series && series.length > 0 && (
        <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10">
          <h2 className="text-2xl font-black mb-5">Лінійки Pall для цього напряму</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {series.map((s) => (
              <Link key={s.name} href={`/catalog?cat=industrial&q=${encodeURIComponent(s.name)}`} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-slate-400">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-black">{s.name}</span>
                  <span className="text-xs font-bold text-red-600">{s.count} поз.</span>
                </div>
                <p className="text-xs text-slate-500 mt-1">{s.text}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        <h2 className="text-2xl font-black mb-6">
          {total ? `Каталожні номери з цінами (${total})` : 'Позиції — під замовлення'}
        </h2>
        {items.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {items.map((item) => (
              <ProductCard key={item.id} item={item} rates={rates} isUk />
            ))}
          </div>
        )}
        {total > items.length && (
          <div className="mt-8 text-center">
            <Link href="/catalog?cat=industrial" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 font-bold text-sm">
              Усі позиції Pall у каталозі <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
        <div className="mt-8 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl sm:text-2xl font-black">Не знайшли свій номер?</h3>
            <p className="text-slate-300 text-sm mt-1">Надішліть каталожний номер Pall або фото етикетки — підберемо й порахуємо з доставкою в Україну.</p>
          </div>
          <a href="#parts-calculator" className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 font-extrabold uppercase text-sm">
            Отримати ціну <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        <p className="mt-6 text-xs text-slate-500 max-w-3xl">
          {note ? `${note} ` : ''}No Limit Goods Ltd — незалежний постачальник, не офіційний дистриб’ютор Pall. Pall та назви лінійок — торгові марки Pall Corporation. Ціни розраховано від прайсу Pall станом на 01.12.2026, підтверджуємо перед замовленням.
        </p>
      </section>

      <RFQSection />
      <Footer />
      <FloatingContact />
      <QuoteCart />
    </div>
  );
}
