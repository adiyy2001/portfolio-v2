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

export const entryLabel = entry => (entry ? `ad:${entry.ad},land:${entry.landing}` : '');

export const composeSource = (entry, detail) =>
  [entryLabel(entry), detail].filter(Boolean).join(',');

export const contactEvent = href => {
  if (/^tel:/i.test(href)) return { method: 'phone', ga4: 'phone_click' };
  if (/^mailto:/i.test(href)) return { method: 'mail', ga4: 'mail_click' };
  return null;
};
