import { storedConsent } from './consent.js';
import { composeSource, observeEntry } from './lead-signals.js';

const clean = value =>
  String(value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, '')
    .slice(0, 40);

const fromCampaign = params => {
  const paid = ['gclid', 'gbraid', 'wbraid'].some(name => params.has(name));
  const parts = ['utm_source', 'utm_medium', 'utm_campaign'].map(name => clean(params.get(name)));
  if (paid) return [parts[0] || 'google', parts[1] || 'cpc', parts[2]].join('/');
  return parts.some(Boolean) ? parts.join('/') : '';
};

const fromReferrer = () => {
  try {
    const host = new URL(document.referrer).hostname;
    return host && host !== window.location.hostname ? `referrer:${clean(host)}` : '';
  } catch {
    return '';
  }
};

let found = '';
let entry = null;
let started = false;

export const sourceAllowed = () => storedConsent() === 'granted';

const navigationType = () => window.performance?.getEntriesByType?.('navigation')?.[0]?.type;

export function captureSource() {
  if (started) return;
  started = true;
  const params = new URLSearchParams(window.location.search);
  const ref = clean(params.get('ref'));
  found = fromCampaign(params) || (ref ? `ref:${ref}` : fromReferrer());
  entry = observeEntry({
    search: window.location.search,
    pathname: window.location.pathname,
    referrer: document.referrer,
    hostname: window.location.hostname,
    navigation: navigationType(),
  });
}

export function readSource() {
  return sourceAllowed() ? found || 'direct' : '';
}

export const readEntrySource = detail => 
  composeSource(sourceAllowed() && entry ? { ad: entry.ad } : null, detail);
