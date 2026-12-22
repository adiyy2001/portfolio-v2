const clickIds = ['gclid', 'gbraid', 'wbraid'];
const landingMax = 60;

const cleanPath = value =>
  String(value ?? '')
    .replace(/[^A-Za-z0-9/._-]/g, '')
    .slice(0, landingMax);

export function readEntry(search, pathname) {
  const params = new URLSearchParams(search);
  const click = clickIds.some(name => params.has(name));
  const utm = Boolean((params.get('utm_source') ?? '').trim());
  const landing = cleanPath(pathname) || '/';
  return { ad: click ? 'yes' : utm ? 'utm' : 'no', landing };
}

const fromSameSite = (referrer, hostname) => {
  try {
    return Boolean(referrer) && new URL(referrer).hostname === hostname;
  } catch {
    return false;
  }
};

export const observeEntry = ({ search, pathname, referrer, hostname, navigation }) => {
  const entry = readEntry(search, pathname);
  if (entry.ad !== 'no') return entry;
  if (navigation === 'reload' || navigation === 'back_forward') return null;
  if (fromSameSite(referrer, hostname)) return null;
  return entry;
};

export const entryLabel = entry => {
  if (!entry) return '';
  return entry.landing ? `ad:${entry.ad},land:${entry.landing}` : `ad:${entry.ad}`;
};

export const composeSource = (entry, detail) =>
  [entryLabel(entry), detail].filter(Boolean).join(',');

export const contactEvent = href => {
  if (/^tel:/i.test(href)) return { method: 'phone', ga4: 'phone_click' };
  if (/^mailto:/i.test(href)) return { method: 'mail', ga4: 'mail_click' };
  return null;
};

export const clickEvents = (cta, href, page) => {
  const tracked = [];
  const ga4 = [];
  if (cta) tracked.push(['cta_click', { cta, page }]);
  const contact = contactEvent(href);
  if (contact) {
    tracked.push(['contact_click', { method: contact.method, page }]);
    ga4.push([contact.ga4, { page }]);
  }
  return { tracked, ga4 };
};
