import React from 'react';
import { Link } from 'gatsby';
import Proof from '../../components/proof';
import Quick from '../../components/quick';
import { shortQuoteId } from '../../components/quote';
import Nudge from '../../components/nudge';
import Case from '../../components/case';
import Close from '../../components/close';
import Fit from '../../components/fit';
import Hero from '../../components/hero';
import Magnet from '../../components/magnet';
import Scene from '../../components/scene';
import { ServiceRack } from '../../components/service';
import Seo from '../../components/seo';
import Tags from '../../components/tags';
import Wzornik from '../../components/wzornik';
import { phone } from '../../services';
import { scanPath, tie } from '../../i18n';

const copy = {
  kicker: 'Freelancer, Wrocław and remote',
  title: 'Websites and shops | in Wrocław.',
  lead: [
    'Websites and online shops for businesses. A site of up to 5 pages ',
    'from PLN 3,500 net',
    ', a shop ',
    'from PLN 4,500 net',
    ', with a written quote in two working days.',
  ],
  lead2:
    'I also build web apps. I take on contracts as a freelancer and invoice B2B, and from the quote through launch to maintenance you talk to me.',
  cta: 'Get a quote',
  call: `Call ${phone.intl}`,
  scan: 'Check accessibility for free',
  scanNote: 'the report is in Polish',
};

export default function Client() {
  return (
    <>
      <Hero
        id="cli-h"
        sr="Adrian Turbiński, "
        kicker={copy.kicker}
        title={copy.title}
        size="cli"
        className="hero--front"
        titleClass="title--sell"
        aside={<Tags lang="en" />}>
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
          <Magnet className="btn" href={`#${shortQuoteId.en}`} data-cta="hero-quote">
            {tie(copy.cta)}
          </Magnet>
          <a className="btn btn--line" href={phone.href} data-cta="hero-call">
            {copy.call}
          </a>
          <span className="cta__scan">
            <Link className="btn btn--line" to={scanPath} data-cta="hero-scan" hrefLang="pl">
              {tie(copy.scan)}
            </Link>
            <span className="cta__note">{copy.scanNote}</span>
          </span>
        </div>
        <p className="lead2" data-rise style={{ '--r': 2 }}>
          {tie(copy.lead2)}
        </p>
      </Hero>
      <ServiceRack lang="en" />
      <Case lang="en" />
      <Proof lang="en" />
      <Quick lang="en" />
      <Nudge lang="en" />
      <Scene lang="en" />
      <Fit lang="en" />
      <Wzornik lang="en" />
      <Close lang="en" edition="cli" dockTarget={shortQuoteId.en} />
    </>
  );
}

export const Head = () => (
  <Seo
    lang="en"
    view="home"
    title="Freelance web developer in Wrocław: apps and sites, Adrian Turbiński"
    description="Freelance developer in Wrocław: web apps and websites for companies, from the quote to maintenance. Front end, back end, deployment and WCAG accessibility."
  />
);
