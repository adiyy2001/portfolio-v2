import { noteEvent } from './adcount';
import { sectionSeen, sectionSteps } from './section-view.js';
import { clickEvents } from './lead-signals';

const counted = new Set([
  'cta_click',
  'contact_click',
  'form_start',
  'generate_lead',
  'form_error',
  'scan_requested',
]);

export function track(name, params = {}) {
  window.gtag?.('event', name, params);
  noteEvent(name, params);
  if (!counted.has(name)) return;
  const label = params.cta ?? params.method ?? params.service ?? params.reason ?? '';
  window.goatcounter?.count?.({
    path: label ? `${name}/${label}` : name,
    title: name,
    event: true,
  });
}

// Enhanced measurement does not log a page_view when Gatsby changes the route (checked on
// production 31.10.2026), so client side navigations send it here. The delay lets the Head
// API swap the document title first.
export function trackPage() {
  window.setTimeout(() => {
    window.gtag?.('event', 'page_view', {
      page_location: window.location.href,
      page_title: document.title,
    });
  }, 100);
}

const scrollMarks = [25, 50, 75];

let stopWatching = () => {};

export function watchPage() {
  stopWatching();
  const page = window.location.pathname;
  const seen = new Set();
  const sections = new IntersectionObserver(
    entries => {
      entries
        .filter(sectionSeen)
        .forEach(entry => {
          const section = entry.target.getAttribute('aria-labelledby') || entry.target.id;
          sections.unobserve(entry.target);
          if (section && !seen.has(section)) {
            seen.add(section);
            track('section_view', { section, page });
          }
        });
    },
    { threshold: sectionSteps },
  );
  document
    .querySelectorAll('main section[aria-labelledby], main section[id]')
    .forEach(section => sections.observe(section));

  const reached = new Set();
  let frame = 0;
  const measure = () => {
    frame = 0;
    const doc = document.documentElement;
    const depth = ((window.scrollY + window.innerHeight) / doc.scrollHeight) * 100;
    scrollMarks
      .filter(mark => depth >= mark && !reached.has(mark))
      .forEach(mark => {
        reached.add(mark);
        track('scroll', { percent_scrolled: mark, page });
      });
  };
  const onScroll = () => {
    if (!frame) frame = window.requestAnimationFrame(measure);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  stopWatching = () => {
    sections.disconnect();
    window.removeEventListener('scroll', onScroll);
    if (frame) window.cancelAnimationFrame(frame);
  };
}

export function trackClicks() {
  document.addEventListener(
    'click',
    event => {
      const target = event.target.closest?.('[data-cta], a[href^="mailto:"], a[href^="tel:"]');
      if (!target) return;
      const { tracked, ga4 } = clickEvents(
        target.dataset.cta,
        target.getAttribute('href'),
        window.location.pathname,
      );
      tracked.forEach(([name, params]) => track(name, params));
      ga4.forEach(([name, params]) => window.gtag?.('event', name, params));
    },
    true,
  );
}
