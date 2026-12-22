import React from 'react';
import { brandsId, tie } from '../i18n';
import Works from './wzornik/works';

const copy = {
  pl: {
    note: 'firmy zmyślone, projekty moje',
    more: 'Marki i aplikacje',
    kinds: 'Rodzaj realizacji',
    play: 'Odtwórz pętle',
    pause: 'Zatrzymaj pętle',
    identity: {
      tab: 'Identyfikacja',
      lead: 'Sześć realizacji z logo, kolorem, typografią, makietami, animacją i brand bookiem. Każda ze stylem dobranym do branży, z plikami do pobrania.',
      all: 'Wszystkie realizacje',
    },
    aso: {
      tab: 'Screenshoty',
      lead: 'Sześć zestawów screenshotów do App Store i Google Play dla zmyślonych aplikacji, po polsku i po angielsku. Każdy w innym stylu, z wariantem do testu A/B, ikonami i paczką plików.',
      all: 'Wszystkie zestawy',
    },
    appPreview: {
      tab: 'App preview',
      lead: 'Sześć animowanych podglądów aplikacji mobilnych dla zmyślonych firm: wersja do App Store, trzy formaty social, pętle na stronę i storyboard. Każdy w innym stylu, z własnym systemem ruchu.',
      all: 'Wszystkie podglądy',
    },
  },
  en: {
    note: 'made-up businesses, my designs',
    more: 'Brands and apps',
    kinds: 'Kind of work',
    play: 'Play the loops',
    pause: 'Pause the loops',
    identity: {
      tab: 'Identity',
      lead: 'Six identity case studies with a logo, colour, typography, mockups, animation and a brand book, each in a style matched to its trade, with downloadable files. The pages are in Polish.',
      all: 'All case studies, in Polish',
    },
    aso: {
      tab: 'Store screenshots',
      lead: 'Six App Store and Google Play screenshot sets for made-up apps, each in its own style, with an A/B test variant, icons and a ZIP of files. The pages are in Polish, while every set switches between Polish and English.',
      all: 'All sets, in Polish',
    },
    appPreview: {
      tab: 'App previews',
      lead: 'Six animated previews of mobile apps for made-up businesses: an App Store cut, three social formats, website loops and a storyboard, each in its own style with its own motion system. The pages are in Polish.',
      all: 'All previews, in Polish',
    },
  },
};

const identity = [
  {
    slug: 'skibka',
    name: 'Skibka',
    pl: 'piekarnia na zakwasie, organiczny rzemieślniczy',
    en: 'sourdough bakery, organic craft',
    palette: ['#3A3128', '#8F5530', '#4F5B33', '#C9AD83', '#F2EDE2'],
  },
  {
    slug: 'nosna',
    name: 'Nośna',
    pl: 'festiwal sztuki nowych mediów, generatywna identyfikacja',
    en: 'new media art festival, generative identity',
    palette: ['#0E0E12', '#FF3D1F', '#00B3A4', '#FF2D95', '#E9E6DE'],
  },
  {
    slug: 'rzut',
    name: 'Rzut',
    pl: 'pracownia architektoniczna, szwajcarski modernizm',
    en: 'architecture studio, Swiss modernism',
    palette: ['#0A0A0A', '#FFFFFF', '#1F4BFF', '#BDBDB9', '#5A5A57'],
  },
  {
    slug: 'klamra',
    name: 'Klamra',
    pl: 'szkoła programowania online, neobrutalizm',
    en: 'online coding school, neo-brutalism',
    palette: ['#111111', '#FFE14A', '#FF5FA8', '#3DDC97', '#5CC8FF'],
  },
  {
    slug: 'cuvee',
    name: 'Cuvée',
    pl: 'hotel z winnicą, luksusowy edytorial',
    en: 'vineyard hotel, luxury editorial',
    palette: ['#15110E', '#F3ECDD', '#B08D57', '#D7BE8D', '#7A5A2A'],
  },
  {
    slug: 'wolnobieg',
    name: 'Wolnobieg',
    pl: 'serwis rowerowy, retro lata 70.',
    en: 'bike repair shop, 1970s retro',
    palette: ['#5B2F14', '#EC7424', '#E9A81D', '#7C8A2B', '#A64A0D'],
  },
];

const aso = [
  {
    slug: 'gran',
    name: 'Grań',
    pl: 'szlaki górskie w Sudetach, panorama ilustracyjna',
    en: 'mountain trails in the Sudetes, illustrated panorama',
  },
  {
    slug: 'szyld',
    name: 'Szyld',
    pl: 'zakupy w lokalnych sklepach, gradienty i przechylone urządzenia',
    en: 'shopping in local stores, gradients and tilted devices',
  },
  {
    slug: 'margines',
    name: 'Margines',
    pl: 'fiszki do nauki języków, odręczne adnotacje',
    en: 'language flashcards, handwritten notes',
  },
  {
    slug: 'chochla',
    name: 'Chochla',
    pl: 'przepisy i plan posiłków, memphis i pop-art',
    en: 'recipes and meal plans, Memphis and pop art',
  },
  {
    slug: 'kruszec',
    name: 'Kruszec',
    pl: 'budżet i inwestowanie, ciemne szkło premium',
    en: 'budgeting and investing, dark premium glass',
  },
  {
    slug: 'bis',
    name: 'Bis',
    pl: 'muzyka i koncerty, Y2K holograficzny chrom',
    en: 'music and gigs, Y2K holographic chrome',
  },
];

const appPreview = [
  {
    slug: 'kasownik',
    name: 'Kasownik',
    pl: 'bilety komunikacji miejskiej, natywny iOS, jasny i czysty',
    en: 'public transport tickets, native iOS, light and clean',
  },
  {
    slug: 'sztanga',
    name: 'Sztanga',
    pl: 'dziennik treningu siłowego, kinetyczna typografia',
    en: 'strength training log, kinetic type',
  },
  {
    slug: 'rygiel',
    name: 'Rygiel',
    pl: 'menedżer haseł z alertami wycieków, ciemny neon i cyber',
    en: 'password manager with breach alerts, dark neon cyber',
  },
  {
    slug: 'kielek',
    name: 'Kiełek',
    pl: 'pielęgnacja roślin domowych, claymorphism pastelowy',
    en: 'houseplant care, pastel claymorphism',
  },
  {
    slug: 'poziomka',
    name: 'Poziomka',
    pl: 'tracker nawyków z grywalizacją, ośmiobitowy pixel art',
    en: 'gamified habit tracker, 8-bit pixel art',
  },
  {
    slug: 'poludnie',
    name: 'Południe',
    pl: 'fotowoltaika i magazyn energii, izometryczny dashboard danych',
    en: 'solar panels and home battery, isometric data dashboard',
  },
];

export default function Brands({ lang }) {
  const t = copy[lang];
  const groups = [
    { id: 'identity', kind: 'id', href: '/wzornik/identyfikacja/', items: identity, ...t.identity },
    { id: 'aso', kind: 'aso', href: '/wzornik/aso/', items: aso, ...t.aso },
    {
      id: 'app-preview',
      kind: 'ap',
      href: '/wzornik/app-preview/',
      items: appPreview,
      ...t.appPreview,
    },
  ];

  return (
    <section className="wz wz--brands" id={brandsId} aria-labelledby="brands-h">
      <Works groups={groups} t={t} lang={lang} />
      <p className="hand-note">{tie(t.note)}</p>
    </section>
  );
}
