import React from 'react';
import Quote, { shortQuoteId } from './quote';
import Split from './split';
import { tie } from '../i18n';
import { phone } from '../services';

const mail = 'contact@adrianturbinski.pl';

const copy = {
  pl: {
    title: 'Napisz albo zadzwoń.',
    hint: 'Podaj kontakt i napisz kilka zdań o projekcie. Wycenę na piśmie dostajesz w dwa dni robocze.',
    subject: 'Projekt',
    telLabel: 'Telefon',
    mailLabel: 'E-mail',
  },
  en: {
    title: 'Write or call.',
    hint: 'A contact and a few sentences are enough. You get a written quote in two working days.',
    subject: 'Project',
    telLabel: 'Phone',
    mailLabel: 'Email',
  },
};

export default function Quick({ lang, service, children }) {
  const t = copy[lang];
  const headingId = `${shortQuoteId[lang]}-h`;
  return (
    <section className="quick" aria-labelledby={headingId}>
      {children}
      <div className="quick__grid">
        <div className="quick__side">
          <h2 className="quick__h" id={headingId}>
            <Split text={t.title} onView />
          </h2>
          <p className="quick__hint">{tie(t.hint)}</p>
          <dl className="quick__direct">
            <div>
              <dt>{t.telLabel}</dt>
              <dd>
                <a href={phone.href}>{lang === 'pl' ? phone.label : phone.intl}</a>
              </dd>
            </div>
            <div>
              <dt>{t.mailLabel}</dt>
              <dd>
                <a href={`mailto:${mail}?subject=${t.subject}`}>{mail}</a>
              </dd>
            </div>
          </dl>
        </div>
        <Quote lang={lang} service={service} short />
      </div>
    </section>
  );
}
