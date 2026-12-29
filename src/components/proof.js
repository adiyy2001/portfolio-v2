import React from 'react';
import { quotesApproved, profile, reviews } from '../testimonials';
import { tie } from '../i18n';

const plural = count => {
  if (count === 1) return 'opinia';
  const last = count % 10;
  return last >= 2 && last <= 4 && (count % 100 < 10 || count % 100 > 20) ? 'opinie' : 'opinii';
};

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const copy = {
  pl: {
    label: 'Opinie z Google',
    summary: `${profile.count} ${plural(profile.count)} w Google, ${profile.rating.pl}`,
    asOf: 'stan na',
    source:
      'Opinie pochodzą z mojego profilu w Google, ich autorami są klienci po wykonanym zleceniu.',
    open: 'Opinia w Google',
  },
  en: {
    label: 'Google reviews',
    summary: `${profile.count} Google ${profile.count === 1 ? 'review' : 'reviews'}, ${profile.rating.en}`,
    asOf: 'as of',
    source:
      'The reviews come from my Google profile and were written by clients after a finished project.',
    open: 'Review on Google',
  },
};

const formatDate = (iso, lang) => {
  const [year, month, day] = iso.split('-');
  return lang === 'pl'
    ? `${Number(day)}.${month}.${year}`
    : `${Number(day)} ${months[Number(month) - 1]} ${year}`;
};

export const ratingLine = lang => copy[lang].summary;

export const ratingDate = lang => `(${copy[lang].asOf} ${formatDate(profile.checkedOn, lang)})`;

function Summary({ lang }) {
  const t = copy[lang];
  return (
    <p className="proof__line">
      <a className="link" href={profile.href} rel="noopener" data-cta="proof-profile">
        {tie(t.summary)}
      </a>{' '}
      <span className="proof__date">
        ({t.asOf} {formatDate(profile.checkedOn, lang)})
      </span>
    </p>
  );
}

export function Review({ lang, company }) {
  const review = reviews.find(item => item.company === company);
  return (
    <figure>
      <blockquote lang="pl">
        <p>{tie(review.text)}</p>
      </blockquote>
      <figcaption>
        <span className="proof__who">
          {review.name}, {review.company}
        </span>
        <a className="link" href={profile.href} rel="noopener" data-cta="proof-profile">
          {copy[lang].open}
        </a>
      </figcaption>
    </figure>
  );
}

export default function Proof({ lang, id, aside, skip }) {
  const t = copy[lang];
  if (!quotesApproved) {
    return (
      <div className="proof proof--line" role="group" aria-label={t.label}>
        <Summary lang={lang} />
      </div>
    );
  }
  return (
    <div
      className={aside ? 'proof proof--with' : 'proof'}
      id={id}
      role="group"
      aria-label={t.label}>
      <ul className="proof__list">
        {reviews
          .filter(review => review.company !== skip)
          .map(review => (
            <li className="proof__item" key={review.company}>
              <Review lang={lang} company={review.company} />
            </li>
          ))}
      </ul>
      <p className="proof__source">{tie(t.source)}</p>
      <Summary lang={lang} />
      {aside}
    </div>
  );
}
