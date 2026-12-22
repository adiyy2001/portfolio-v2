import React from 'react';
import { Link, withPrefix } from 'gatsby';
import Case from './case';
import Close from './close';
import Fit from './fit';
import GuideShelf from './guides';
import Hero from './hero';
import Magnet from './magnet';
import Proof, { ratingLine } from './proof';
import Quick from './quick';
import Quote, { shortQuoteId } from './quote';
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
      ', sklep ',
      'od 4 500 zł netto',
      '. Wycenę na piśmie dostajesz w dwa dni robocze.',
    ],
    cta: 'Wyceń projekt',
    call: `Zadzwoń: ${phone.label}`,
    scan: ['Masz już stronę?', 'Sprawdź jej dostępność za darmo'],
    before: 'przed',
    after: 'po',
    fitting: 'Przeróbka strony behawiorystki psów z Wrocławia',
    beforeAlt: 'Strona behawiorystki psów na telefonie przed przeróbką',
    afterAlt: 'Ta sama strona na telefonie po przeróbce',
    fittingTo: '/archive/behawiorystka-psow/',
    prices: 'Ceny od, netto',
  },
  en: {
    sr: 'Adrian Turbiński. ',
    kicker: 'Freelancer, Wrocław and remote',
    title: 'Websites | for companies, | made to measure.',
    lead: [
      'A site of up to 5 pages ',
      'from PLN 3,500 net',
      ', an online shop ',
      'from PLN 4,500 net',
      '. You get a written quote in two working days.',
    ],
    cta: 'Get a quote',
    call: `Call ${phone.intl}`,
    scan: ['Already have a site?', 'Check its accessibility for free (report in Polish)'],
    before: 'before',
    after: 'after',
    fitting: 'A dog behaviourist site from Wrocław, reworked',
    beforeAlt: 'The dog behaviourist site on a phone before the rework',
    afterAlt: 'The same site on a phone after the rework',
    fittingTo: '/archive/behawiorystka-psow/',
    prices: 'Starting prices, net',
  },
};

function Fitting({ t }) {
  return (
    <figure className="fitting">
      <div className="fitting__pair">
        {[
          ['przed', t.before, t.beforeAlt],
          ['po', t.after, t.afterAlt],
        ].map(([file, name, alt]) => (
          <div className={`fitting__piece fitting__piece--${file}`} key={file}>
            <img
              src={withPrefix(`/media/behawiorystka/tel-home-${file}.webp`)}
              alt={alt}
              decoding="async"
            />
            <span className="fitting__mark">{name}</span>
          </div>
        ))}
      </div>
      <figcaption>
        <Link className="link" to={t.fittingTo} data-cta="hero-case">
          {tie(t.fitting)}
        </Link>
      </figcaption>
    </figure>
  );
}

function Hangers({ lang, t }) {
  return (
    <ul className="hangers" aria-label={t.prices}>
      {['sites', 'shop', 'apps'].map((key, n) => {
        const s = services[key][lang];
        return (
          <li key={key}>
            <Tag n={n} tilt={[-1.5, 1, -0.75][n]}>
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

const asides = {
  slip: ({ lang }) => <Quote lang={lang} short />,
  fitting: ({ t }) => <Fitting t={t} />,
  hangers: ({ lang, t }) => <Hangers lang={lang} t={t} />,
};

export default function Front({ lang, layout = 'slip' }) {
  const t = copy[lang];
  const Aside = asides[layout];
  return (
    <>
      <Hero
        id="cli-h"
        sr={t.sr}
        kicker={t.kicker}
        title={t.title}
        size="cli"
        className={`hero--front hero--${layout}`}
        titleClass="title--front"
        aside={
          <div className="hero__aside">
            <Aside lang={lang} t={t} />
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
          </a>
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
      <Steps lang={lang} items={services.sites[lang].steps} />
      {layout !== 'slip' && <Quick lang={lang} />}
      <Wzornik lang={lang} />
      <Fit lang={lang} />
      {lang === 'pl' && <GuideShelf />}
      <Close lang={lang} edition="cli" dockTarget={shortQuoteId[lang]} />
    </>
  );
}
