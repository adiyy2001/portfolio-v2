import React from 'react';
import Alteration from '../../components/alteration';
import Close from '../../components/close';
import Seo from '../../components/seo';

export default function DogBehaviourist() {
  return (
    <>
      <Alteration />
      <Close lang="pl" edition="cli" />
    </>
  );
}

export const Head = () => (
  <Seo
    lang="pl"
    path="/archive/behawiorystka-psow/"
    title="Psi Pawer: przeróbka strony behawiorystki, Adrian Turbiński"
    description="Przed i po: nowy krój strony na Wixie, krótsze metki w Google i pomiary Lighthouse, także te, które wyszły gorzej."
    client={{ name: 'Psi Pawer', site: 'https://psipawer.wixsite.com/psi-pawer' }}
  />
);
