import React from 'react';
import { Link } from 'gatsby';
import { m, useReducedMotion } from 'framer-motion';
import { useGuides } from './guides';
import { usePosts } from './posts';
import { openConsent } from '../consent';
import {
  blogPath,
  guidePath,
  privacyPath,
  routes,
  scanPath,
  scanTermsPath,
  termsPath,
  ui,
} from '../i18n';
import { phone } from '../services';
import { duration, ease, instant } from '../motion';
import { letters, needle, thread } from '../wordmark';

const seen = { once: true, amount: 0.6 };

export default function Footer({ lang }) {
  const t = ui[lang];
  const reduce = useReducedMotion();
  const hasBlog = usePosts().length > 0;
  const hasGuide = useGuides().length > 0 && lang === 'pl';
  return (
    <footer className="mini">
      <svg
        className="mini__wm"
        viewBox="0 -10 5120 950"
        preserveAspectRatio="xMinYMid meet"
        aria-hidden="true"
        focusable="false">
        <path d={letters} />
        <m.path
          className="mini__thread"
          d={thread}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={seen}
          transition={reduce ? instant : { duration: duration.thread, ease: ease.draw }}
        />
        <m.circle
          className="mini__knot"
          cx="5040"
          cy="70"
          r="22"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={seen}
          transition={
            reduce
              ? instant
              : { duration: duration.knot, delay: duration.thread - 0.1, ease: ease.out }
          }
        />
        <path fillRule="evenodd" d={needle} />
      </svg>
      <p>{t.footerName}</p>
      <p className="mini__links">
        <Link to={routes.services[lang]}>{t.footerServices}</Link>
        {t.footerScan && <Link to={scanPath}>{t.footerScan}</Link>}
        <Link to={routes.work[lang]}>{t.footerWork}</Link>
        <Link to={routes.about[lang]}>{t.footerAbout}</Link>
        <Link to={routes.contact[lang]}>{t.footerContact}</Link>
        {hasGuide && <Link to={guidePath}>Poradnik dla firm</Link>}
        {hasBlog && (
          <Link to={blogPath} hrefLang="en">
            {t.footerBlog}
          </Link>
        )}
        <a href="mailto:contact@adrianturbinski.pl">{t.footerMail}</a>
        <a href={phone.href}>{lang === 'pl' ? phone.label : phone.intl}</a>
        <a href="https://www.linkedin.com/in/adrianturbinski" rel="noopener">
          LinkedIn
        </a>
        <a href="https://github.com/adiyy2001" rel="noopener">
          GitHub
        </a>
        <Link to={privacyPath[lang]}>{t.footerPrivacy}</Link>
        {t.footerScanTerms && <Link to={scanTermsPath}>{t.footerScanTerms}</Link>}
        {termsPath[lang] && <Link to={termsPath[lang]}>Terms</Link>}
        <button type="button" className="mini__consent" onClick={openConsent}>
          {t.footerConsent}
        </button>
      </p>
    </footer>
  );
}
