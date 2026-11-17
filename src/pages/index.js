import React from 'react';
import { Link } from 'gatsby';
import Proof from '../components/proof';
import Quick from '../components/quick';
import { shortQuoteId } from '../components/quote';
import Nudge from '../components/nudge';
import Case from '../components/case';
import Close from '../components/close';
import Fit from '../components/fit';
import GuideShelf from '../components/guides';
import Hero from '../components/hero';
import Magnet from '../components/magnet';
import Scene from '../components/scene';
import { ServiceRack } from '../components/service';
import Seo from '../components/seo';
import Tags from '../components/tags';
import Wzornik from '../components/wzornik';
import { phone } from '../services';
import { scanPath, tie } from '../i18n';

const copy = {
  kicker: 'Freelancer, Wrocław i zdalnie',
  title: 'Strony i sklepy | internetowe | we Wrocławiu.',
  lead: [
    'Dla firm: strona do 5 podstron ',
    'od 3 500 zł netto',
    ', sklep ',
    'od 4 500 zł netto',
    '. Wycenę na piśmie dostajesz w dwa dni robocze.',
  ],
  lead2:
    'Robię też aplikacje webowe. Zlecenia biorę jako freelancer na fakturę B2B, a od wyceny po utrzymanie rozmawiasz ze mną.',
  cta: 'Wyceń projekt',
  call: `Tel. ${phone.label}`,
  scan: 'Sprawdź dostępność za darmo',
  scanNote: 'raport w kilkanaście minut',
};

export default function Client() {
  return (
    <>
      <Hero
        id="cli-h"
        sr="Adrian Turbiński. "
        kicker={copy.kicker}
        title={copy.title}
        size="cli"
        className="hero--front"
        titleClass="title--sell"
        aside={<Tags lang="pl" />}>
        <p className="lead" data-rise style={{ '--r': 0 }}>
          {copy.lead.map((part, i) =>
            i % 2 ? (
              <span className="nw" key={part}>
                {part}
              </span>
            ) : (
              tie(part)
            ),
          )}
        </p>
        <div className="cta cta--hero" data-rise style={{ '--r': 1 }}>
          <Magnet className="btn" href={`#${shortQuoteId.pl}`} data-cta="hero-quote">
            {tie(copy.cta)}
          </Magnet>
          <a className="btn btn--line" href={phone.href} data-cta="hero-call">
            {copy.call}
          </a>
          <span className="cta__scan">
            <Link className="btn btn--line" to={scanPath} data-cta="hero-scan">
              {tie(copy.scan)}
            </Link>
            <span className="cta__note">{copy.scanNote}</span>
          </span>
        </div>
        <p className="lead2" data-rise style={{ '--r': 2 }}>
          {tie(copy.lead2)}
        </p>
      </Hero>
      <ServiceRack lang="pl" />
      <Case lang="pl" />
      <Proof lang="pl" />
      <Quick lang="pl" />
      <Nudge lang="pl" />
      <Scene lang="pl" />
      <Fit lang="pl" />
      <Wzornik lang="pl" />
      <GuideShelf />
      <Close lang="pl" edition="cli" dockTarget={shortQuoteId.pl} />
    </>
  );
}

export const Head = () => (
  <Seo
    lang="pl"
    view="home"
    title="Strony internetowe i aplikacje webowe dla firm, Wrocław, Adrian Turbiński"
    description="Freelancer z Wrocławia: aplikacje webowe i strony internetowe dla firm, od wyceny po utrzymanie. Front, back, wdrożenie i dostępność według WCAG."
  />
);
