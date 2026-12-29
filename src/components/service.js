import React from 'react';
import { Link } from 'gatsby';
import Case from './case';
import Close from './close';
import GuideShelf from './guides';
import Hero from './hero';
import Magnet from './magnet';
import Reveal from './reveal';
import Scene from './scene';
import Split from './split';
import Steps from './steps';
import { briefPath, routes, scanPath, tie } from '../i18n';
import { phone, serviceKeys, services, servicesIndex } from '../services';
import Proof, { Review } from './proof';
import Quote, { shortQuoteId } from './quote';

const copy = {
  pl: {
    write: 'Wyceń projekt',
    call: `Zadzwoń: ${phone.label}`,
    includedTitle: 'Co dostajesz.',
    includedLabel: 'W cenie',
    whoTitle: 'Dla kogo.',
    samples: 'Przykładowe strony we Wzorniku',
    stepsTitle: 'Jak to szyjemy.',
    faqTitle: 'Pytania.',
    moreTitle: 'Inne usługi.',
    rackTitle: 'Cennik na wieszaku.',
    rackLabel: 'Ceny usług',
    rackLead: 'Ceny od, netto, dla typowego zakresu. Dokładną wycenę dostajesz na piśmie.',
    all: 'Wszystkie usługi i ceny',
    price: 'Cena',
    time: 'Termin',
    packagesTitle: 'Pakiety.',
    popular: 'Najczęściej',
    excludedTitle: 'Poza ceną',
    measureTitle: 'Co mierzymy.',
    measureLead: 'Przed startem spisujemy liczby, po miesiącu liczymy je drugi raz.',
    sitesLead: 'Szukasz strony dla firmy? Zobacz',
    sitesLink: 'strony internetowe Wrocław, od 2 990 zł netto',
  },
  en: {
    write: 'Get a quote',
    call: `Call: ${phone.intl}`,
    includedTitle: 'What you get.',
    includedLabel: 'Included',
    whoTitle: 'Who it is for.',
    samples: 'Sample sites in the Wzornik (Polish)',
    stepsTitle: 'How we sew it.',
    faqTitle: 'Questions.',
    moreTitle: 'Other services.',
    rackTitle: 'Prices on the rack.',
    rackLabel: 'Service prices',
    rackLead: 'Starting prices, net, for a typical scope. You get an exact written quote.',
    all: 'All services and prices',
    price: 'Price',
    time: 'Delivery',
    packagesTitle: 'Packages.',
    popular: 'Most often',
    excludedTitle: 'Not in the price',
    measureTitle: 'What we measure.',
    measureLead: 'We write the numbers down before the start and count them again after a month.',
    briefLead: 'Preparing to ask for a quote? Fill in the free',
    briefLink: 'website brief template',
  },
};

function BriefNote({ lang, className }) {
  const t = copy[lang];
  if (!t.briefLead) return null;
  return (
    <p className={className}>
      {tie(t.briefLead)}{' '}
      <Link className="link" to={briefPath} data-cta="brief-link">
        {t.briefLink}
      </Link>
      .
    </p>
  );
}

function SitesNote({ lang, className }) {
  const t = copy[lang];
  if (!t.sitesLead) return null;
  return (
    <p className={className}>
      {tie(t.sitesLead)}{' '}
      <Link className="link" to={routes['svc-sites'][lang]} data-cta="sites-link">
        {tie(t.sitesLink)}
      </Link>
      .
    </p>
  );
}

function LinkLine({ lead, text, to, className }) {
  return (
    <p className={className}>
      {tie(lead)}{' '}
      <Link className="link" to={to}>
        {tie(text)}
      </Link>
      .
    </p>
  );
}

function Terms({ data }) {
  return (
    <dl className="facts">
      {data.terms.map(([label, text]) => (
        <div className="facts__row" key={label}>
          <dt>{tie(label)}</dt>
          <dd>{tie(text)}</dd>
        </div>
      ))}
      <div className="facts__row">
        <dt>{tie(data.works.label)}</dt>
        {data.works.items.map(([name, text, to]) => (
          <dd key={to}>
            <Link className="facts__link" to={to} data-cta="price-work">
              {name}
            </Link>
            {tie(`, ${text}`)}
          </dd>
        ))}
      </div>
    </dl>
  );
}

function Pricing({ data }) {
  return (
    <section className="packs" aria-labelledby="price-h">
      <div className="sec-head">
        <h2 className="h2" id="price-h">
          <Split text={data.title} onView />
          <span className="h2__label">{data.label}</span>
        </h2>
        <p className="sec-head__side">{tie(data.lead)}</p>
      </div>
      <ol className="packs__list">
        {data.cards.map((card, i) => (
          <Reveal as="li" className="packs__item" key={card.name} style={{ '--i': i }}>
            <h3 className="packs__name">{tie(card.name)}</h3>
            <p className="packs__price">
              {tie(card.price)}
              <small>{tie(card.note)}</small>
            </p>
            {card.time && <p className="packs__time">{tie(card.time)}</p>}
            <p className="packs__text">{tie(card.text)}</p>
            <ul className="packs__items">
              {card.items.map(item => (
                <li key={item}>{tie(item)}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
      {data.terms && <Terms data={data} />}
      {data.review && (
        <div className="proof__item packs__review">
          <Review lang="pl" company={data.review} />
        </div>
      )}
      {data.note && <p className="packs__care">{tie(data.note)}</p>}
      {data.market && (
        <>
          <div className="packs__out">
            <h3 className="packs__out-h">{tie(data.marketTitle)}</h3>
            <ul className="packs__out-list">
              {data.market.map(([name, range]) => (
                <li key={name}>
                  {tie(name)}: {tie(range)}
                </li>
              ))}
            </ul>
          </div>
          <p className="packs__care">{tie(data.marketNote)}</p>
        </>
      )}
      {data.links.map(link => (
        <LinkLine key={link.to} className="packs__care" {...link} />
      ))}
    </section>
  );
}

function Owns({ data }) {
  return (
    <section className="measure" aria-labelledby="owns-h">
      <div className="sec-head">
        <h2 className="h2" id="owns-h">
          <Split text={data.title} onView />
          <span className="h2__label">{data.label}</span>
        </h2>
        <p className="sec-head__side">{tie(data.lead)}</p>
      </div>
      <ol className="measure__list">
        {data.items.map((item, i) => (
          <Reveal as="li" className="measure__item" key={item} style={{ '--i': i }}>
            {tie(item)}
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

function Local({ data }) {
  return (
    <section className="paper fit" aria-labelledby="local-h">
      <div className="fit__grid">
        <div className="fit__text">
          <h2 className="h2" id="local-h">
            <Split text={data.title} onView />
          </h2>
          <p className="fit__lead">{tie(data.lead)}</p>
          <p className="fit__body">{tie(data.body)}</p>
          <p className="fit__body">
            {tie(data.cases.lead)}{' '}
            {data.cases.items.map(([name, to], i) => (
              <React.Fragment key={to}>
                {i > 0 && ', '}
                <Link className="link" to={to}>
                  {name}
                </Link>
              </React.Fragment>
            ))}
            .
          </p>
          <LinkLine className="fit__body" {...data.guide} />
        </div>
        <Reveal className="care" role="group" aria-label={data.boxLabel}>
          <p className="care__big">{tie(data.big)}</p>
          <ul className="care__list">
            {data.items.map(item => (
              <li key={item}>{tie(item)}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Contact({ lang, scan, target }) {
  const t = copy[lang];
  return (
    <div className="cta cta--hero">
      <Magnet className="btn" href={`#${target}`} data-cta="service-quote">
        {tie(t.write)}
      </Magnet>
      <a className="btn btn--line" href={phone.href}>
        {t.call}
      </a>
      {scan && (
        <Link className="link" to={scanPath} data-cta="service-scan">
          {tie(scan)}
        </Link>
      )}
    </div>
  );
}

function Rack({ lang, current, headingId, title, label, lead, paper, children }) {
  const keys = serviceKeys.filter(key => key !== current);
  return (
    <section className={paper ? 'paper rack-svc' : 'rack-svc'} aria-labelledby={headingId}>
      <div className="sec-head">
        <h2 className="h2" id={headingId}>
          <Split text={title} onView />
          {label && <span className="h2__label">{label}</span>}
        </h2>
      </div>
      {lead && <p className="rack-svc__lead">{tie(lead)}</p>}
      <ul className="rack-svc__list">
        {keys.map((key, i) => {
          const s = services[key][lang];
          return (
            <Reveal as="li" className="rack-svc__item" key={key} style={{ '--i': i }}>
              <Link className="rack-svc__link" to={routes[`svc-${key}`][lang]}>
                <span className="rack-svc__name">{tie(s.name)}</span>
                <span className="rack-svc__short">{tie(s.short)}</span>
                <span className="rack-svc__price">
                  {tie(s.price)} <small>{tie(s.priceNote)}</small>
                </span>
              </Link>
            </Reveal>
          );
        })}
      </ul>
      {children}
    </section>
  );
}

const leadKeys = ['sites', 'shop', 'apps'];

export function PriceRack({ lang }) {
  const t = copy[lang];
  return (
    <section className="rack-svc rack-svc--front" aria-labelledby="rack-svc-h">
      <div className="sec-head">
        <h2 className="h2" id="rack-svc-h">
          <Split text={t.rackTitle} onView />
          <span className="h2__label">{t.rackLabel}</span>
        </h2>
        <p className="sec-head__side">{tie(t.rackLead)}</p>
      </div>
      <ul className="rack-svc__list rack-svc__list--main">
        {leadKeys.map((key, i) => {
          const s = services[key][lang];
          return (
            <li className="rack-svc__item" key={key} style={{ '--i': i }}>
              <Link
                className="rack-svc__link"
                to={routes[`svc-${key}`][lang]}
                data-cta={`rack-${key}`}>
                <span className="rack-svc__name">{tie(s.name)}</span>
                <span className="rack-svc__short">{tie(s.short)}</span>
                <span className="rack-svc__price">
                  {tie(s.price)} <small>{tie(s.priceNote)}</small>
                  <small>{tie(s.time)}</small>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <ul className="measures">
        {serviceKeys
          .filter(key => !leadKeys.includes(key))
          .map(key => {
            const s = services[key][lang];
            return (
              <li key={key}>
                <Link
                  className="measures__row"
                  to={routes[`svc-${key}`][lang]}
                  data-cta={`rack-${key}`}>
                  <span className="measures__name">{tie(s.name)}</span>
                  <span className="measures__short">{tie(s.short)}</span>
                  <span className="measures__price">
                    {tie(s.price)} <small>{tie(s.priceNote)}</small>
                  </span>
                </Link>
              </li>
            );
          })}
      </ul>
      <p className="rack-svc__all">
        <Link className="link" to={routes.services[lang]}>
          {tie(t.all)}
        </Link>
      </p>
      <BriefNote lang={lang} className="rack-svc__brief" />
    </section>
  );
}

export function ServicesIndex({ lang }) {
  const t = servicesIndex[lang];
  const { name, price, priceNote } = services.sites[lang];
  return (
    <>
      <Hero
        id="svc-h"
        title={t.title}
        size="work"
        className="hero--front hero--slip hero--service"
        titleClass="title--front"
        aside={
          <div className="hero__aside">
            <Quote lang={lang} short />
          </div>
        }>
        <dl className="gauge">
          <div className="gauge__row">
            <dt>{tie(name)}</dt>
            <dd>
              <strong>{tie(price)}</strong> {tie(priceNote)}
            </dd>
          </div>
          <div className="gauge__row">
            <dt>{t.rateLabel}</dt>
            <dd>
              <strong>{tie(t.rate)}</strong> {tie(`${t.rateNote}, ${t.rateMeta}`)}
            </dd>
          </div>
        </dl>
        <Contact lang={lang} target={shortQuoteId[lang]} />
        <p className="lead">{tie(t.lead)}</p>
      </Hero>
      <Rack lang={lang} headingId="svc-list-h" title={`${t.label}.`} paper>
        <SitesNote lang={lang} className="rack-svc__brief" />
      </Rack>
      {lang === 'pl' && <GuideShelf />}
      <Close lang={lang} edition="cli" dockTarget={shortQuoteId[lang]} />
    </>
  );
}

export default function Service({ id, lang }) {
  const s = services[id][lang];
  const t = copy[lang];
  return (
    <>
      <Hero
        id="svc-h"
        sr={s.sr ?? `${s.name}, `}
        kicker={s.kicker}
        title={s.title}
        size="work"
        className="hero--front hero--slip hero--service"
        titleClass="title--front"
        aside={
          <div className="hero__aside">
            <Quote lang={lang} service={id} short />
          </div>
        }>
        <dl className="gauge">
          <div className="gauge__row">
            <dt>{t.price}</dt>
            <dd>
              <strong>{tie(s.price)}</strong> {tie(s.priceNote)}
            </dd>
          </div>
          <div className="gauge__row">
            <dt>{t.time}</dt>
            <dd>{tie(s.time)}</dd>
          </div>
        </dl>
        <Contact lang={lang} scan={s.scan} target={shortQuoteId[lang]} />
        <p className="lead">{tie(s.lead)}</p>
      </Hero>
      <Proof lang={lang} skip={s.pricing?.review} />
      {id === 'apps' && <Scene lang={lang} />}
      <section className="paper fit" aria-labelledby="svc-in-h">
        <div className="fit__grid">
          <div className="fit__text">
            <h2 className="h2" id="svc-in-h">
              <Split text={t.includedTitle} onView />
            </h2>
            <p className="fit__lead">{tie(s.body)}</p>
            <p className="fit__body">{tie(s.foot)}</p>
          </div>
          <Reveal className="care" role="group" aria-label={t.includedLabel}>
            <p className="care__big">{tie(s.time)}</p>
            <ul className="care__list">
              {s.includes.map(item => (
                <li key={item}>{tie(item)}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
      {s.pricing && <Pricing data={s.pricing} />}
      {s.packages && (
        <section className="packs" aria-labelledby="packs-h">
          <div className="sec-head">
            <h2 className="h2" id="packs-h">
              <Split text={t.packagesTitle} onView />
            </h2>
            <p className="sec-head__side">{tie(s.packagesLead)}</p>
          </div>
          <ol className="packs__list">
            {s.packages.map((pack, i) => (
              <Reveal
                as="li"
                className={i === 1 ? 'packs__item packs__item--mid' : 'packs__item'}
                key={pack.name}
                style={{ '--i': i }}>
                {i === 1 && <span className="packs__flag">{tie(t.popular)}</span>}
                <h3 className="packs__name">{tie(pack.name)}</h3>
                <p className="packs__price">
                  {tie(pack.price)}
                  {pack.monthly && <small>+ {tie(pack.monthly)}</small>}
                </p>
                <p className="packs__time">{tie(pack.time)}</p>
                <p className="packs__text">{tie(pack.text)}</p>
                <ul className="packs__items">
                  {pack.items.map(item => (
                    <li key={item}>{tie(item)}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ol>
          {s.care && <p className="packs__care">{tie(s.care)}</p>}
          {s.excluded && (
            <div className="packs__out">
              <h3 className="packs__out-h">{tie(t.excludedTitle)}</h3>
              <ul className="packs__out-list">
                {s.excluded.map(item => (
                  <li key={item}>{tie(item)}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}
      <section className="who" aria-labelledby="who-h">
        <div className="sec-head">
          <h2 className="h2" id="who-h">
            <Split text={t.whoTitle} onView />
          </h2>
          <p className="sec-head__side">{tie(s.whoLead)}</p>
        </div>
        <ol className="who__list">
          {s.who.map((item, i) => (
            <Reveal as="li" className="who__item" key={item} style={{ '--i': i }}>
              {tie(item)}
            </Reveal>
          ))}
        </ol>
        {id === 'sites' && (
          <p className="who__more">
            <a className="link" href="/wzornik/">
              {tie(t.samples)}
            </a>
          </p>
        )}
        {id === 'apps' && <BriefNote lang={lang} className="who__more" />}
      </section>
      <Steps lang={lang} items={s.steps} title={t.stepsTitle} />
      {s.owns && <Owns data={s.owns} />}
      {s.local && <Local data={s.local} />}
      {s.measure && (
        <section className="measure" aria-labelledby="measure-h">
          <div className="sec-head">
            <h2 className="h2" id="measure-h">
              <Split text={t.measureTitle} onView />
            </h2>
            <p className="sec-head__side">{tie(t.measureLead)}</p>
          </div>
          <ol className="measure__list">
            {s.measure.map((item, i) => (
              <Reveal as="li" className="measure__item" key={item} style={{ '--i': i }}>
                {tie(item)}
              </Reveal>
            ))}
          </ol>
        </section>
      )}
      {services[id].proof && <Case lang={lang} />}
      <section className="faq" aria-labelledby="faq-h">
        <div className="sec-head">
          <h2 className="h2" id="faq-h">
            <Split text={t.faqTitle} onView />
          </h2>
        </div>
        <div className="faq__list">
          {s.faq.map(([q, a]) => (
            <details className="faq__item" key={q}>
              <summary className="faq__q">{tie(q)}</summary>
              <p className="faq__a">{tie(a)}</p>
            </details>
          ))}
        </div>
      </section>
      <Rack lang={lang} current={id} headingId="svc-more-h" title={t.moreTitle} />
      <Close lang={lang} edition="cli" service={id} dockTarget={shortQuoteId[lang]} />
    </>
  );
}
