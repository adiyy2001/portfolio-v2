export const routes = {
  home: { pl: '/', en: '/en/' },
  rec: { pl: '/dla-rekrutera/', en: '/en/for-recruiters/' },
  cli: { pl: '/dla-klienta/', en: '/en/for-clients/' },
  contact: { pl: '/kontakt/', en: '/en/contact/' },
  about: { pl: '/o-mnie/', en: '/en/about/' },
  work: { pl: '/archive/', en: '/en/archive/' },
  case: { pl: '/archive/tailorcloth/', en: '/en/archive/tailorcloth/' },
  flagtide: { pl: '/archive/flagtide/', en: '/en/archive/flagtide/' },
  gridtwin: { pl: '/archive/gridtwin/', en: '/en/archive/gridtwin/' },
  coschema: { pl: '/archive/coschema/', en: '/en/archive/coschema/' },
  'signal-timeline': { pl: '/archive/signal-timeline/', en: '/en/archive/signal-timeline/' },
  eventhorizon: { pl: '/archive/eventhorizon/', en: '/en/archive/eventhorizon/' },
  fieldline: { pl: '/archive/fieldline/', en: '/en/archive/fieldline/' },
  services: { pl: '/uslugi/', en: '/en/services/' },
  'svc-apps': { pl: '/uslugi/aplikacje-webowe/', en: '/en/services/web-applications/' },
  'svc-sites': { pl: '/uslugi/strony-internetowe/', en: '/en/services/websites/' },
  'svc-shop': { pl: '/uslugi/sklepy-internetowe/', en: '/en/services/online-stores/' },
  'svc-flow': { pl: '/uslugi/automatyzacja-procesow/', en: '/en/services/process-automation/' },
  'svc-integ': { pl: '/uslugi/integracje-ksef/', en: '/en/services/integrations-ksef/' },
  'svc-bot': { pl: '/uslugi/asystent-ai/', en: '/en/services/ai-assistant/' },
  'svc-wcag': { pl: '/uslugi/dostepnosc-wcag/', en: '/en/services/wcag-accessibility/' },
  'svc-care': { pl: '/uslugi/utrzymanie/', en: '/en/services/maintenance/' },
};

export const ui = {
  pl: {
    skip: 'Przejdź do treści',
    markAria: 'Adrian Turbiński, strona główna',
    edAria: 'Wersje strony',
    menuAria: 'Menu główne',
    menuServices: 'Usługi',
    menuWork: 'Realizacje',
    menuContact: 'Kontakt',
    menuScan: 'Skaner',
    edFor: 'Szyte dla:',
    edRec: 'rekrutera',
    edCli: 'klienta',
    langAria: 'Język',
    footerName: 'Adrian Turbiński, Wrocław, NIP 8952236530',
    footerMail: 'E-mail',
    footerWork: 'Realizacje',
    footerBlog: 'Blog techniczny (po angielsku)',
    footerAbout: 'O mnie',
    footerContact: 'Kontakt',
    footerServices: 'Usługi',
    footerPrivacy: 'Prywatność',
    footerScan: 'Skaner dostępności',
    footerScanTerms: 'Regulamin skanera',
    footerConsent: 'Ustawienia statystyk',
    words: {
      home: 'Na miarę',
      rec: 'dla rekrutera',
      cli: 'dla klienta',
      contact: 'kontakt',
      about: 'o mnie',
      work: 'projekty',
      case: 'TailorCloth',
      flagtide: 'flagtide',
      gridtwin: 'gridtwin',
      coschema: 'coschema',
      'signal-timeline': 'signal-timeline',
      eventhorizon: 'eventhorizon',
      fieldline: 'fieldline',
      blog: 'blog',
      brief: 'brief',
      guide: 'poradnik',
      scan: 'skaner',
      services: 'usługi',
      'svc-apps': 'aplikacje',
      'svc-sites': 'strony',
      'svc-shop': 'sklepy',
      'svc-flow': 'automatyzacje',
      'svc-integ': 'integracje i KSeF',
      'svc-bot': 'asystent AI',
      'svc-wcag': 'dostępność',
      'svc-care': 'utrzymanie',
    },
  },
  en: {
    skip: 'Skip to content',
    markAria: 'Adrian Turbiński, home',
    edAria: 'Site editions',
    menuAria: 'Main menu',
    menuServices: 'Services',
    menuWork: 'Work',
    menuContact: 'Contact',
    edFor: 'Cut for:',
    edRec: 'recruiters',
    edCli: 'clients',
    langAria: 'Language',
    footerName: 'Adrian Turbiński, Wrocław, tax ID (NIP) 8952236530',
    footerMail: 'Email',
    footerWork: 'Work',
    footerBlog: 'Engineering blog',
    footerAbout: 'About',
    footerContact: 'Contact',
    footerServices: 'Services',
    footerPrivacy: 'Privacy',
    footerConsent: 'Statistics settings',
    words: {
      home: 'Made to measure',
      rec: 'for recruiters',
      cli: 'for clients',
      contact: 'contact',
      about: 'about',
      work: 'projects',
      case: 'TailorCloth',
      flagtide: 'flagtide',
      gridtwin: 'gridtwin',
      coschema: 'coschema',
      'signal-timeline': 'signal-timeline',
      eventhorizon: 'eventhorizon',
      fieldline: 'fieldline',
      blog: 'blog',
      brief: 'website brief',
      guide: 'guide',
      services: 'services',
      'svc-apps': 'web apps',
      'svc-sites': 'websites',
      'svc-shop': 'online stores',
      'svc-flow': 'automation',
      'svc-integ': 'integrations and KSeF',
      'svc-bot': 'AI assistant',
      'svc-wcag': 'accessibility',
      'svc-care': 'upkeep',
    },
  },
};

export const blogPath = '/blog/';

export const guidePath = '/poradnik/';

export const briefPath = '/en/website-brief/';

export const privacyPath = { pl: '/polityka-prywatnosci/', en: '/en/privacy/' };
export const termsPath = { en: '/en/terms/' };

export const scanPath = '/skaner/';
export const scanTermsPath = '/regulamin-skanera/';
export const scanPrivacyPath = '/polityka-prywatnosci/#skaner';

export function locate(path) {
  for (const view of Object.keys(routes)) {
    for (const lang of ['pl', 'en']) {
      if (routes[view][lang] === path) return { lang, view };
    }
  }
  if (path === briefPath) return { lang: 'en', view: 'brief' };
  if (path.startsWith(blogPath)) return { lang: 'en', view: 'blog' };
  if (path.startsWith(guidePath)) return { lang: 'pl', view: 'guide' };
  if (path === scanPath) return { lang: 'pl', view: 'scan' };
  return { lang: path.startsWith('/en/') ? 'en' : 'pl', view: null };
}

const orphan = /(^|\s)([A-Za-zĄąĆćĘęŁłŃńÓóŚśŹźŻż])\s/g;

const priceGap = /(\d) (?=\d{3}(?!\d)|zł)/g;

export function tie(text) {
  return text.replace(orphan, '$1$2 ').replace(orphan, '$1$2 ').replace(priceGap, '$1 ');
}

const titleMax = 65;

export const signedTitle = title => {
  const signed = `${title}, Adrian Turbiński`;
  return signed.length <= titleMax ? signed : title;
};

export const brandsId = 'marki';
