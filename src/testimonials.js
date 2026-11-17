export const quotesApproved = false;

export const profile = {
  href: 'https://maps.google.com/?cid=14709967096891217800',
  rating: { pl: '5,0', en: '5.0' },
  count: 2,
  checkedOn: '2026-11-17',
};

export const reviews = [
  {
    name: 'DO UZUPEŁNIENIA: imię i nazwisko autora opinii, jak w Google',
    company: 'ReWektor',
    text: 'DO UZUPEŁNIENIA: dosłowny tekst opinii z profilu Google, za zgodą autora',
  },
  {
    name: 'DO UZUPEŁNIENIA: imię i nazwisko autorki opinii, jak w Google',
    company: 'Muse Drapes',
    text: 'DO UZUPEŁNIENIA: dosłowny tekst opinii z profilu Google, za zgodą autorki',
  },
];

export const isPlaceholder = value => value.startsWith('DO UZUPEŁNIENIA');

export const unfilled = reviews.some(review => Object.values(review).some(isPlaceholder));

if (quotesApproved && unfilled) {
  throw new Error('testimonials: fill every DO UZUPEŁNIENIA field before turning quotes on');
}
