import React from 'react';
import Front from '../../components/front';
import Seo from '../../components/seo';

export default function Client() {
  return <Front lang="en" />;
}

export const Head = () => (
  <Seo
    lang="en"
    view="home"
    title="Freelance web developer in Wrocław: apps and sites, Adrian Turbiński"
    description="Freelance developer in Wrocław: web apps and websites for companies, from the quote to maintenance. Front end, back end, deployment and WCAG accessibility."
  />
);
