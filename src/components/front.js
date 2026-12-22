import React from 'react';
import { Link } from 'gatsby';
import Case from './case';
import Close from './close';
import Fit from './fit';
import GuideShelf from './guides';
import Hero from './hero';
import Magnet from './magnet';
import Proof, { ratingDate, ratingLine } from './proof';
import Quote, { shortQuoteId } from './quote';
import ScanOffer from './scan-offer';
import { PriceRack } from './service';
import Steps from './steps';
import Tags, { Tag } from './tags';
import Wzornik from './wzornik';
import { phone, services } from '../services';
import { routes, scanPath, tie } from '../i18n';

const proofId = { pl: 'opinie', en: 'reviews' };

const copy = {
  pl: {
    sr: 'Adrian Turbiński. ',
    kicker: 'Freelancer, Wrocław i zdalnie',
    title: 'Strony internetowe | dla firm, | szyte na miarę.',
    lead: [
      'Strona do 5 podstron ',
      'od 3 500 zł netto',
      ', w cenie projekt, SEO i wizytówka Google. Wycenę na piśmie dostajesz w dwa dni robocze.',
    ],
    cta: 'Wyceń projekt',
    call: `Zadzwoń: ${phone.label}`,
    scan: ['Masz już stronę?', 'Sprawdź jej dostępność za darmo'],
    prices: 'Ceny od, netto',
  },
  en: {
    sr: 'Adrian Turbiński. ',
    kicker: 'Freelancer, Wrocław and remote',
    title: 'Websites | for companies, | made to measure.',
    lead: [
      'A site of up to 5 pages ',
      'from PLN 3,500 net',
      ', with design, SEO and a Google Business Profile included. You get a written quote in two working days.',
    ],
    cta: 'Get a quote',
    call: `Call ${phone.intl}`,
    scan: ['Already have a site?', 'Check its accessibility for free (report in Polish)'],
    prices: 'Starting prices, net',
  },
};

function Hangers({ lang, t }) {
  return (
    <ul className="hangers" aria-label={t.prices}>
      {['sites', 'shop'].map((key, n) => {
        const s = services[key][lang];
        return (
          <li key={key}>
            <Tag n={n} tilt={[-1, 0.75][n]}>
              <Link
                className="hangers__link"
                to={routes[`svc-${key}`][lang]}
                data-cta={`hero-price-${key}`}>
                <span className="hangers__name">{tie(s.name)}</span>
                <span className="hangers__price">{tie(s.price)}</span>
                <span className="hangers__note">{tie(s.priceNote)}</span>
              </Link>
            </Tag>
          </li>
        );
      })}
    </ul>
  );
}

export default function Front({ lang }) {
  const t = copy[lang];
  return (
    <>
      <Hero
        id="cli-h"
        sr={t.sr}
        kicker={t.kicker}
        title={t.title}
        size="cli"
        className="hero--front hero--slip"
        titleClass="title--front"
        aside={
          <div className="hero__aside">
            <Hangers lang={lang} t={t} />
            <Quote lang={lang} short />
          </div>
        }>
        <p className="lead">
          {t.lead.map((part, i) =>
            i % 2 ? (
              <span className="nw" key={part}>
                {part}
              </span>
            ) : (
              tie(part)
            ),
          )}
        </p>
        <div className="cta cta--hero">
          <Magnet className="btn" href={`#${shortQuoteId[lang]}`} data-cta="hero-quote">
            {tie(t.cta)}
          </Magnet>
          <a className="btn btn--line" href={phone.href} data-cta="hero-call">
            {tie(t.call)}
          </a>
        </div>
        <p className="hero__facts">
          <a className="link" href={`#${proofId[lang]}`} data-cta="hero-proof">
            {tie(ratingLine(lang))}
          </a>{' '}
          {tie(ratingDate(lang))}
        </p>
        <p className="hero__facts">
          {tie(t.scan[0])}{' '}
          <Link className="link" to={scanPath} data-cta="hero-scan">
            {tie(t.scan[1])}
          </Link>
        </p>
      </Hero>
      <Proof lang={lang} id={proofId[lang]} aside={<Tags lang={lang} />} />
      <Case lang={lang} />
      <PriceRack lang={lang} />
      {lang === 'pl' && <ScanOffer />}
      <Steps lang={lang} items={services.sites[lang].steps} />
      <Wzornik lang={lang} />
      <Fit lang={lang} />
      {lang === 'pl' && <GuideShelf />}
      <Close lang={lang} edition="cli" dockTarget={shortQuoteId[lang]} />
    </>
  );
}
