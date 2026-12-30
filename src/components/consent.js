import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { Link } from 'gatsby';
import {
  composeChoice,
  consentAllows,
  consentKinds,
  consentPending,
  consentRequests,
  saveConsent,
  subscribeConsent,
} from '../consent';
import { privacyPath, tie } from '../i18n';

const copy = {
  pl: {
    aria: 'Zgoda na statystyki',
    text: 'Za Twoją zgodą Google Analytics i Microsoft Clarity zapiszą ciasteczka, a po wejściu z reklamy zapiszę też krótki ślad wizyty, bez ciasteczek. Dzięki temu wiem, które strony są czytane i gdzie ktoś się gubi. Bez zgody liczę tylko anonimowe wejścia, bez ciasteczek.',
    policy: 'Polityka prywatności',
    accept: 'Zgadzam się',
    customize: 'Personalizuj',
    save: 'Zapisz wybór',
    reject: 'Tylko niezbędne',
    legend: 'Na co się zgadzasz?',
    kinds: {
      analytics: ['Google Analytics', 'które strony są czytane'],
      clarity: ['Microsoft Clarity', 'mapy kliknięć i nagrania wizyt, bez treści formularzy'],
      source: ['Źródło wizyty', 'skąd przychodzisz i co robisz po wejściu z reklamy'],
    },
    always:
      'Zawsze działa: zapamiętanie Twojego wyboru i liczenie wejść bez ciasteczek i identyfikatorów, także przez Google Analytics.',
  },
  en: {
    aria: 'Consent to statistics',
    text: 'With your consent Google Analytics and Microsoft Clarity set cookies, and after a visit from an ad I also keep a short visit record, without cookies. That shows me which pages get read and where people get stuck. Without it I only count anonymous visits, with no cookies.',
    policy: 'Privacy policy',
    accept: 'I agree',
    customize: 'Customise',
    save: 'Save choice',
    reject: 'Necessary only',
    legend: 'What do you agree to?',
    kinds: {
      analytics: ['Google Analytics', 'which pages get read'],
      clarity: ['Microsoft Clarity', 'click maps and visit recordings, without form contents'],
      source: ['Visit source', 'where you come from and what you do after an ad click'],
    },
    always:
      'Always on: remembering your choice and counting visits without cookies or identifiers, also through Google Analytics.',
  },
};

export default function Consent({ lang }) {
  const t = copy[lang];
  const open = useSyncExternalStore(subscribeConsent, consentPending, () => true);
  const requests = useSyncExternalStore(subscribeConsent, consentRequests, () => 0);
  const [picked, setPicked] = useState(null);
  const choices = useRef(null);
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
    setPicked(consentKinds.filter(consentAllows));
    box.current.focus({ preventScroll: true });
  }, [open, requests]);

  useEffect(() => {
    if (open) return;
    const place = opener.current?.getBoundingClientRect();
    if (place && place.bottom > 0 && place.top < window.innerHeight)
      opener.current.focus({ preventScroll: true });
    opener.current = null;
  }, [open]);

  const decide = choice => {
    setPicked(null);
    saveConsent(choice);
  };

  const customize = () => {
    flushSync(() => setPicked(consentKinds.filter(consentAllows)));
    choices.current.querySelector('input').focus();
  };

  const toggle = kind =>
    setPicked(now => (now.includes(kind) ? now.filter(item => item !== kind) : [...now, kind]));

  if (!open) return null;

  return (
    <section className="consent" ref={box} aria-label={t.aria} tabIndex={-1}>
      <p className="consent__text">
        {tie(t.text)} <Link to={privacyPath[lang]}>{t.policy}</Link>
      </p>
      {picked && (
        <fieldset className="consent__choices" ref={choices}>
          <legend>{t.legend}</legend>
          {consentKinds.map(kind => (
            <label key={kind} className="consent__choice">
              <input
                type="checkbox"
                name={kind}
                checked={picked.includes(kind)}
                onChange={() => toggle(kind)}
              />
              <span>
                <strong>{t.kinds[kind][0]}</strong>: {tie(t.kinds[kind][1])}
              </span>
            </label>
          ))}
          <p className="consent__always">{tie(t.always)}</p>
        </fieldset>
      )}
      <div className="consent__actions">
        <button type="button" className="btn" onClick={() => decide('granted')}>
          {t.accept}
        </button>
        {picked ? (
          <button
            key="save"
            type="button"
            className="btn"
            onClick={event => event.detail < 2 && decide(composeChoice(picked))}>
            {t.save}
          </button>
        ) : (
          <button key="customize" type="button" className="btn" onClick={customize}>
            {t.customize}
          </button>
        )}
        <button type="button" className="btn" onClick={() => decide('denied')}>
          {t.reject}
        </button>
      </div>
    </section>
  );
}
