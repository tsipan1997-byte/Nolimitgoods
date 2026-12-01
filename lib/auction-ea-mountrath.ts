// Лоти з аукціону Euro Auctions у Маунтраті (графство Ліш, Ірландія), 5 і 7 грудня 2026.
// Зібрано 01.12.2026 з каталогу аукціону (779 позицій, переважно інструмент, контейнери й дрібниця):
// лише техніка з фото — телескопічні навантажувачі, екскаватори, думпери, пікап, вантажівка.
// 5 грудня — живі торги (Ring 1), 7 грудня — онлайн-таймер (інструмент і обладнання, техніки там немає).
// Торги в євро. Ставки тут не зберігаються.

import type { AuctionInfo, AuctionLot } from './auction-lots';

const AUCTION = 'ea-mountrath-dec';
const DAY1 = Date.UTC(2026, 11, 5, 9, 0); // 05.12.2026, 09:00 за Дубліном (= UTC)
const IMG = 'https://images.euroauctionslive.com/auction-1022/';
const BASE = 'https://www.euroauctions.com/en/equipment-search/product/';

export const EA_MOUNTRATH_AUCTION: AuctionInfo = {
  id: AUCTION,
  house: 'Euro Auctions',
  name: 'Mountrath - 5th & 7th December 2026',
  place: 'Маунтрат, Ірландія',
  dates: '5 і 7 грудня 2026',
  format: 'Живі торги + онлайн-ставки',
  totalLots: 779,
  unreserved: true,
  url: 'https://www.euroauctions.com/en/auctions/mountrath-5th-7th-december-2026',
  currency: 'EUR',
};

type Raw = {
  item: string; cat: AuctionLot['category']; path: string; title: string; original: string;
  year: number | null; hours?: number | null; specs: string; img: string; unused?: boolean;
};

const MINI = 'excavators/mini-excavators';

const RAW: Raw[] = [
  { item: '650007722', cat: 'telehandlers', path: 'telescopic-handlers/telehandlers', title: 'Телескопічний навантажувач Merlo P40.17', original: '2008 Merlo P40.17', year: 2008, specs: 'турбо, вирівнювання рами, камера заднього виду, вила', img: 'ea4728d97555480ea835ea1ffb8fe66b' },
  { item: '650007922', cat: 'excavators', path: 'excavators/wheeled-excavators', title: 'Колісний перевантажувач Case WX210', original: 'Case WX210', year: null, specs: 'аутригери, підйомна кабіна, гідролінія, передня і задня камери', img: '98651130cf3a4ac0ac6e08ab554cdd57' },
  { item: '650007111', cat: 'excavators', path: 'excavators/6-ton-excavators', title: 'Гусеничний екскаватор Kobelco SK80MSR, 8 т', original: '2001 Kobelco SK80MSR', year: 2001, specs: 'гумові гусениці, відвал, зміщення стріли, швидкозмінник, гідролінія', img: '571d2a15e2a9494b8963a27b538f4add' },
  { item: '650007112', cat: 'excavators', path: MINI, title: 'Міні-екскаватор JCB 8026 CTS, 2,6 т', original: '2018 JCB 8026CTS', year: 2018, specs: 'гумові гусениці, відвал, зміщення стріли, швидкозмінник, гідролінія', img: '2774dc247c2e462daee944659b4043a5' },
  { item: '650007113', cat: 'excavators', path: MINI, title: 'Міні-екскаватор JCB 8026 CTS, 2,6 т', original: '2018 JCB 8026CTS', year: 2018, specs: 'гумові гусениці, відвал, зміщення стріли, швидкозмінник, гідролінія', img: '715a170ae8814501a315bccf4b0caf5d' },
  { item: '650007114', cat: 'excavators', path: MINI, title: 'Міні-екскаватор JCB 8026 CTS, 2,6 т', original: '2017 JCB 8026CTS', year: 2017, specs: 'гумові гусениці, відвал, зміщення стріли, швидкозмінник, гідролінія', img: 'c72d2490f4eb4572be9c8578f1365bbb' },
  { item: '650007426', cat: 'excavators', path: MINI, title: 'Міні-екскаватор Hyundai R55-7, 5,5 т', original: '2012 Hyundai R55-7', year: 2012, specs: 'башмаки 400 мм, відвал, гідролінія', img: '43f9815bc8494880a4ba7507a2a03296' },
  { item: '100382308', cat: 'excavators', path: MINI, title: 'Міні-екскаватор Doosan DH55-V, 5,5 т', original: 'Doosan DH55-V', year: null, specs: 'башмаки 400 мм, відвал, гідролінія', img: '2c65e4d25a1244a9928c5f4e20aa8766' },
  { item: '100382311', cat: 'excavators', path: MINI, title: 'Міні-екскаватор Hitachi ZX50U-2, 5 т', original: 'Hitachi ZX50U-2', year: null, specs: 'башмаки 400 мм, відвал, зміщення стріли, гідролінія', img: 'bf014aeccc4449ef96eeda8019d02e9a' },
  { item: '100382304', cat: 'excavators', path: MINI, title: 'Міні-екскаватор Hitachi ZX50U-3F, 5 т', original: 'Hitachi ZX50U-3F', year: null, specs: 'башмаки 400 мм, відвал, зміщення стріли, кондиціонер', img: 'cd28382d82464240a1d28d95c90c7292' },
  { item: '100382310', cat: 'excavators', path: MINI, title: 'Міні-екскаватор IHI 55NS, 5,5 т', original: 'IHI 55NS', year: null, specs: 'башмаки 400 мм, відвал, гідролінія', img: 'e904acae8ab341a7bea4707e25ed6b8e' },
  { item: '650007851', cat: 'excavators', path: 'dumpers/site-dumpers', title: 'Думпер Thwaites, 3 т', original: '2015 Thwaites 3 Ton', year: 2015, specs: 'дуга безпеки', img: 'd5c883859ab2476bacb1cb65c7c715e1' },
  { item: '650007099', cat: 'excavators', path: 'dumpers/site-dumpers', title: 'Думпер Terex, 3 т, поворотний кузов', original: '2006 Terex 3 Ton Swivel Skip Dumper', year: 2006, specs: 'дуга безпеки', img: '6dd3ab34914240bda53903d3cde21e0e' },
  { item: '650007711', cat: 'pickups', path: 'commercial-vehicles/pick-up-trucks', title: 'Пікап Toyota Hilux', original: '2010 Toyota Hilux', year: 2010, specs: '4WD, механіка 5 ст., подвійна кабіна, кондиціонер, кунг, висувний лоток (без ПДВ)', img: '5d9786ddb86c45e99302342690e8ec84' },
  { item: '650007844', cat: 'trucks', path: 'commercial-vehicles/curtain-side-trucks', title: 'Тентована вантажівка Isuzu 4x2', original: '2014 Isuzu 4x2 Curtainsider Lorry', year: 2014, specs: 'гідроборт, 3 камери, автомат, ірландська реєстрація', img: '9aba3522828b4304b64c28f752dc72e2' },
];

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export const EA_MOUNTRATH_LOTS: AuctionLot[] = RAW.map((r) => ({
  auction: AUCTION,
  lot: '',
  item: r.item,
  title: r.title,
  original: r.original,
  category: r.cat,
  year: r.year,
  hours: r.hours ?? null,
  specs: r.specs,
  unused: !!r.unused,
  inoperable: false,
  location: 'Маунтрат, Ірландія',
  endsAt: DAY1,
  live: true,
  img: `${IMG}${r.item}/${r.img}.jpeg`,
  url: `${BASE}${r.item}/0/${r.path}/${slug(r.original)}`,
}));
