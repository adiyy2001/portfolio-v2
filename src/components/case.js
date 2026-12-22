import React from 'react';
import { Link, graphql, useStaticQuery } from 'gatsby';
import { m, useReducedMotion, useSpring } from 'framer-motion';
import { cases } from './also';
import Cases from './cases';
import Reveal from './reveal';
import Split from './split';
import { routes, tie } from '../i18n';
import { spring } from '../motion';

const copy = {
  id: 'tailorcloth',
  href: 'https://tailorcloth.com/',
  tech: 'Odoo, Python, JavaScript, PostgreSQL',
  pl: {
    title: 'Na miarę, dosłownie.',
    label: 'Realizacje dla firm',
    lead: 'Aplikacja dla firmy krawieckiej, strona z panelem dla stolarza, przeróbka strony behawiorystki i sklep na Shopify.',
    alt: 'Formularz zamówienia koszuli na miarę w platformie TailorCloth: tkanina główna, tkanina kontrastowa i miejsce kontrastu na kołnierzu',
    caption: 'Formularz zamówienia na miarę, zrzut z tailorcloth.com',
    kind: 'Strona i platforma zamówień',
    meta: 'Firma krawiecka z Krakowa',
    desc: 'Strona na Odoo i własne moduły do zarządzania produktami. Bezpieczna platforma dla zaufanych użytkowników, faktury krajowe i zagraniczne, zautomatyzowane procesy magazynowe. Do tego zamawianie bez cen, pod indywidualne oferty.',
    team: 'Zrobione z zespołem, który prowadziłem w Media Hunters. Dziś stronę utrzymuje inna agencja.',
    more: 'Więcej o projekcie',
    go: 'Zobacz projekt',
    gridTitle: 'Pozostałe realizacje dla firm',
    showMore: 'Pokaż więcej',
  },
  en: {
    title: 'Made to measure, literally.',
    label: 'Case study: an app for a tailoring company',
    lead: "We've already built a made-to-measure app for a tailoring company.",
    alt: 'Made-to-measure shirt order form in the TailorCloth platform: main fabric, contrast fabric and where the contrast goes on the collar',
    caption: 'The made-to-measure order form, screenshot from tailorcloth.com',
    kind: 'Website and order platform',
    meta: 'A tailoring company from Kraków',
    desc: 'Odoo website with custom modules for managing products. Supports domestic and international invoicing. Automated warehouse processes and order without prices (for individual offers). Secure website for trusted users.',
    team: 'Built with the team I led at Media Hunters. Another agency maintains the site today.',
    more: 'More about the project',
  },
};

export default function Case({ lang }) {
  const t = copy[lang];
  const { shot } = useStaticQuery(graphql`
    query {
      shot: file(
        sourceInstanceName: { eq: "images" }
        relativePath: { eq: "tailorcloth-order.webp" }
      ) {
        childImageSharp {
          gatsbyImageData(
            layout: CONSTRAINED
            width: 680
            outputPixelDensities: [0.5, 0.75, 1, 1.5, 2]
            sizes: "(min-width: 1430px) 680px, (min-width: 900px) 47.6vw, 91.2vw"
            formats: [WEBP, AVIF]
            quality: 80
            placeholder: NONE
          )
        }
      }
    }
  `);
  const { images, width, height } = shot.childImageSharp.gatsbyImageData;
  const reduce = useReducedMotion();
  const rotateX = useSpring(0, spring.tilt);
  const rotateY = useSpring(0, spring.tilt);

  const tilt = event => {
    if (reduce || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - box.left) / box.width - 0.5;
    const ny = (event.clientY - box.top) / box.height - 0.5;
    rotateX.set(-ny * 7);
    rotateY.set(nx * 7);
  };

  const release = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <section className="case" id={copy.id} aria-labelledby="case-h">
      <div className="sec-head">
        <h2 className="h2" id="case-h">
          <Split text={t.title} onView />
          <span className="h2__label">{t.label}</span>
        </h2>
        <p className="sec-head__side">{tie(t.lead)}</p>
      </div>
      <article className="case__body">
        <Reveal as="figure" className="case__swatch" onPointerMove={tilt} onPointerLeave={release}>
          <m.div className="case__in" style={{ rotateX, rotateY }}>
            <Link className="case__shot" to={routes.case[lang]} data-cta="case-shot">
              <picture>
                {images.sources.map(source => (
                  <source
                    key={source.type}
                    type={source.type}
                    srcSet={source.srcSet}
                    sizes={source.sizes}
                  />
                ))}
                <img
                  src={images.fallback.src}
                  srcSet={images.fallback.srcSet}
                  sizes={images.fallback.sizes}
                  width={width}
                  height={height}
                  loading="lazy"
                  decoding="async"
                  alt={t.alt}
                />
              </picture>
            </Link>
          </m.div>
          <figcaption>{tie(t.caption)}</figcaption>
        </Reveal>
        <Reveal className="case__text">
          <p className="tag">{tie(t.kind)}</p>
          <h3 className="case__name">
            <a href={copy.href} target="_blank" rel="noopener noreferrer">
              TailorCloth
            </a>
          </h3>
          <p className="case__meta">{tie(t.meta)}</p>
          <p className="case__desc">{tie(t.desc)}</p>
          <p className="case__team">{tie(t.team)}</p>
          <p className="case__tech">{copy.tech}</p>
          <div className="case__links">
            <Link className="link" to={routes.case[lang]}>
              {tie(t.more)}
            </Link>
            <a className="link" href={copy.href} target="_blank" rel="noopener noreferrer">
              tailorcloth.com
            </a>
          </div>
        </Reveal>
      </article>
      {lang === 'pl' && (
        <div className="case__also">
          <Cases
            items={cases}
            go={t.go}
            title={t.gridTitle}
            titleId="case-more-h"
            moreLabel={t.showMore}
          />
        </div>
      )}
    </section>
  );
}
