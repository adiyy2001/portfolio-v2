import React from 'react';
import BudujZdrowo from '../../components/budujzdrowo';
import Close from '../../components/close';
import Seo from '../../components/seo';

export default function BudujZdrowoCase() {
  return (
    <>
      <BudujZdrowo />
      <Close lang="pl" edition="cli" />
    </>
  );
}

export const Head = () => (
  <Seo
    lang="pl"
    path="/archive/budujzdrowo/"
    title="Strona internetowa dla firmy budowlanej, domy szkieletowe"
    description="Strona internetowa firmy budowlanej z kalkulatorem kosztów, 18 realizacjami i formularzem zapytania. Zobacz, co zbudowałem dla wykonawcy domów."
    client={{ name: 'Zdrowa Budowa', site: 'https://budujzdrowo.pl/' }}
  />
);
