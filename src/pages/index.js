import React from 'react';
import Front from '../components/front';
import Seo from '../components/seo';

export default function Client() {
  return <Front lang="pl" />;
}

export const Head = () => (
  <Seo
    lang="pl"
    view="home"
    title="Strony internetowe dla firm, Wrocław, Adrian Turbiński"
    description="Robię strony internetowe dla firm i aplikacje webowe. Strona internetowa dla firmy od 3 500 zł netto, wycena w dwa dni robocze. Freelancer z Wrocławia."
  />
);
