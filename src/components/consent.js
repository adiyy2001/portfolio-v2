import React, { useEffect, useRef, useSyncExternalStore } from 'react';
import { Link } from 'gatsby';
import { consentPending, consentRequests, saveConsent, subscribeConsent } from '../consent';
import { privacyPath, tie } from '../i18n';

const copy = {
  pl: {
    aria: 'Zgoda na statystyki',
    text: 'Za Twoją zgodą Google Analytics i Microsoft Clarity zapiszą ciasteczka, a po wejściu z reklamy zapiszę też krótki ślad wizyty, bez ciasteczek. Dzięki temu wiem, które strony są czytane i gdzie ktoś się gubi. Bez zgody liczę tylko anonimowe wejścia, bez ciasteczek.',
    policy: 'Polityka prywatności',
    accept: 'Zgadzam się',
    reject: 'Nie zgadzam się',
  },
  en: {
    aria: 'Consent to statistics',
    text: 'With your consent Google Analytics and Microsoft Clarity set cookies, and after a visit from an ad I also keep a short visit record, without cookies. That shows me which pages get read and where people get stuck. Without it I only count anonymous visits, with no cookies.',
    policy: 'Privacy policy',
    accept: 'I agree',
    reject: 'I disagree',
  },
};

export default function Consent({ lang }) {
  const t = copy[lang];
  const open = useSyncExternalStore(subscribeConsent, consentPending, () => true);
  const requests = useSyncExternalStore(subscribeConsent, consentRequests, () => 0);
  const box = useRef(null);
  const opener = useRef(null);

  useEffect(() => {
    if (!open || !box.current) return undefined;
    const root = document.documentElement;
    const fit = () => {
      if (!box.current.offsetHeight) return;
      const space = window.innerHeight - box.current.getBoundingClientRect().top;
      root.style.setProperty('--consent-space', `${Math.ceil(space) + 12}px`);
    };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(box.current);
    window.addEventListener('resize', fit);
    return () => {
      watch.disconnect();
      window.removeEventListener('resize', fit);
      root.style.removeProperty('--consent-space');
    };
  }, [open]);

  useEffect(() => {
    if (!open || !requests || !box.current) return;
    opener.current = document.activeElement;
    box.current.focus({ preventScroll: true });
  }, [open, requests]);

  useEffect(() => {
    if (open) return;
    const place = opener.current?.getBoundingClientRect();
    if (place && place.bottom > 0 && place.top < window.innerHeight)
      opener.current.focus({ preventScroll: true });
    opener.current = null;
  }, [open]);

  if (!open) return null;

  return (
    <section className="consent" ref={box} aria-label={t.aria} tabIndex={-1}>
      <p className="consent__text">
        {tie(t.text)} <Link to={privacyPath[lang]}>{t.policy}</Link>
      </p>
      <div className="consent__actions">
        <button type="button" className="btn" onClick={() => saveConsent('denied')}>
          {t.reject}
        </button>
        <button type="button" className="btn" onClick={() => saveConsent('granted')}>
          {t.accept}
        </button>
      </div>
    </section>
  );
}
