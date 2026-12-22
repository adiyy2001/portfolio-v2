import React from 'react';
import Hero from '../components/hero';
import Seo from '../components/seo';
import Work from '../components/work';
import { tie } from '../i18n';

export default function Archive() {
  return (
    <>
      <Hero id="work-h" sr="Realizacje, " title="Z warsztatu." size="work">
        <p className="lead" data-rise style={{ '--r': 0 }}>
          {tie(
            'Sześć wdrożeń dla firm, sześć publicznych repozytoriów i dziesięć przykładowych stron.',
          )}
        </p>
        <p className="lead2" data-rise style={{ '--r': 1 }}>
          {tie(
            'TailorCloth zrobiłem z zespołem, pozostałe pięć sam. Repozytoria są moje, a strony to moje projekty dla zmyślonych firm.',
          )}
        </p>
      </Hero>
      <Work lang="pl" />
    </>
  );
}

export const Head = () => (
  <Seo
    lang="pl"
    view="work"
    title="Realizacje: strony, sklepy i aplikacje dla firm"
    description="Zobacz, jak wygląda strona, sklep albo aplikacja zrobiona dla firmy: sześć wdrożeń, w tym strona stolarza i sklep z torebkami, oraz repozytoria z demo."
  />
);
