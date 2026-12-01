'use client';

import React from 'react';
import Header from './components/header';
import HeroSection from './components/hero-section';
import RFQSection from './components/rfq-section';
import PriceShowcase from './components/price-showcase';
import CategoryTiles from './components/category-tiles';
import AuctionsTeaser from './components/auctions-teaser';
import SoldPricesStrip from './components/sold-prices-strip';
import UpcomingAuctions from './components/upcoming-auctions';
import QuoteCart from './components/quote-cart';
import SocialSection from './components/social-section';
import TrustSection from './components/trust-section';
import BrandsStrip from './components/brands-strip';
import DeliveriesSection from './components/deliveries-section';
import ContactSection from './components/contact-section';
import Footer from './components/footer';
import FloatingContact from './components/floating-contact';

// Головна: запчастини → аукціони → про нас. Схема двигуна — окрема сторінка /skhema-dvyhuna.
export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-red-500 selection:text-white">
      <Header />

      <HeroSection />

      {/* ЗАПЧАСТИНИ: категорії каталогу (Pall веде в розділ /pall) і популярні позиції з цінами */}
      <CategoryTiles />
      <PriceShowcase />

      {/* АУКЦІОНИ: найближчі торги, як ми ставимо, за скільки продали */}
      <UpcomingAuctions />
      <AuctionsTeaser />
      <SoldPricesStrip />

      {/* ПРО НАС: як працюємо, реквізити, доставки, бренди */}
      <TrustSection />
      <div id="deliveries">
        <DeliveriesSection />
      </div>
      <BrandsStrip />

      {/* Форма запиту: сюди ведуть усі кнопки «Отримати ціну» */}
      <RFQSection />

      <SocialSection />

      <div id="contacts">
        <ContactSection />
      </div>

      <Footer />
      <FloatingContact />
      <QuoteCart />
    </div>
  );
}
