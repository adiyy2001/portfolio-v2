import React from 'react';
import { Link } from 'gatsby';
import ScanSample from './scan-sample';
import Split from './split';
import { scanPath, tie } from '../i18n';

const facts = [
  'do 10 podstron, na telefonie i na komputerze',
  'każda bariera z przykładem poprawki, po polsku',
  'raport do pobrania w PDF',
];

export default function ScanOffer() {
  return (
    <section className="scan-offer" id="skaner" aria-labelledby="scan-offer-h">
      <div className="scan-offer__text">
        <h2 className="h2" id="scan-offer-h">
          <Split text="Masz już stronę?" onView />
        </h2>
        <p className="lead">
          {tie(
            'Sprawdź za darmo, co utrudnia klientom czytanie, klikanie i wypełnianie formularzy. Podajesz adres strony i e-mail, a po kilkunastu minutach dostajesz raport.',
          )}
        </p>
        <ul className="scan-offer__facts">
          {facts.map(fact => (
            <li key={fact}>{tie(fact)}</li>
          ))}
        </ul>
        <Link className="btn" to={scanPath} data-cta="home-scan">
          {tie('Sprawdź swoją stronę za darmo')}
        </Link>
        <p className="scan-offer__note">
          {tie('Automat znajduje tylko część barier, resztę trzeba sprawdzić ręcznie.')}
        </p>
      </div>
      <ScanSample />
    </section>
  );
}
