export const consentKey = 'consent';

export const consentKinds = ['analytics', 'clarity', 'source'];

export const clarityId = 'z3yqyzew1g';

export const clarityLoader = `(function(c,l,a,r,i,t,y){if(c[a])return;c[a]=function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);c[a]('consentv2',{ad_Storage:'denied',analytics_Storage:'granted'})})(window,document,"clarity","script","${clarityId}");`;

export function loadClarity() {
  if (window.clarity) return;
  const script = document.createElement('script');
  script.text = clarityLoader;
  document.head.appendChild(script);
}

function resumeClarity() {
  if (window.clarity) {
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
  } else {
    loadClarity();
  }
}

function stopClarity() {
  window.clarity?.('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
  window.clarity?.('consent', false);
}

const changeEvent = 'consent:change';

let reopened = false;
let requests = 0;
let chosen = null;
let restartOwed = false;
const startedForms = new Set();

export function storedConsent() {
  try {
    return window.localStorage.getItem(consentKey) ?? chosen;
  } catch {
    return chosen;
  }
}

export const allows = (choice, kind) =>
  choice === 'granted' || (choice || '').split(',').includes(kind);

export const consentAllows = kind => allows(storedConsent(), kind);

export function composeChoice(kinds) {
  const picked = consentKinds.filter(kind => kinds.includes(kind));
  if (picked.length === consentKinds.length) return 'granted';
  return picked.join(',') || 'denied';
}

export function saveConsent(choice) {
  const before = storedConsent();
  reopened = false;
  try {
    window.localStorage.setItem(consentKey, choice);
  } catch {
    chosen = choice;
  }
  applyConsent(before, choice);
  if (restartOwed) window.location.reload();
}

function applyConsent(before, choice) {
  window.dispatchEvent(new Event(changeEvent));
  window.gtag?.('consent', 'update', {
    analytics_storage: allows(choice, 'analytics') ? 'granted' : 'denied',
  });
  const leftAnalytics = allows(before, 'analytics') && !allows(choice, 'analytics');
  const restart = Boolean(window.clarity) && (leftAnalytics || !allows(choice, 'clarity'));
  if (allows(choice, 'clarity')) {
    if (!restart) resumeClarity();
  } else {
    stopClarity();
  }
  dropRefusedCookies(choice);
  restartOwed = restart || (restartOwed && !allows(choice, 'analytics'));
}

function restartIfOwed() {
  if (!restartOwed || [...startedForms].some(form => form.isConnected)) return false;
  window.location.reload();
  return true;
}

export function leavePage() {
  startedForms.clear();
  return restartIfOwed();
}

export function dropRefusedCookies(choice = storedConsent()) {
  if (!allows(choice, 'analytics')) dropCookies(name => name === '_ga' || name.startsWith('_ga_'));
  if (!allows(choice, 'clarity')) dropCookies(name => ['_clck', '_clsk'].includes(name));
}

function dropCookies(matches) {
  const domain = window.location.hostname.replace(/^www\./, '');
  document.cookie
    .split('; ')
    .map(entry => entry.split('=')[0])
    .filter(matches)
    .forEach(name => {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`;
      document.cookie = `${name}=; Max-Age=0; path=/`;
    });
}

export function followOtherTabs() {
  window.addEventListener('input', event => {
    if (event.target.form) startedForms.add(event.target.form);
  });
  window.addEventListener('storage', event => {
    if (event.key !== consentKey) return;
    reopened = false;
    applyConsent(event.oldValue, event.newValue);
    restartIfOwed();
  });
}

export function openConsent() {
  reopened = true;
  requests += 1;
  document.documentElement.classList.remove('consent-known');
  window.dispatchEvent(new Event(changeEvent));
}

export function subscribeConsent(notify) {
  window.addEventListener(changeEvent, notify);
  return () => window.removeEventListener(changeEvent, notify);
}

export const consentPending = () => reopened || !storedConsent();

export const consentRequests = () => requests;
