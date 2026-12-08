// Central business details, also used in the JSON-LD that search engines read.
export const site = {
  name: 'Jack Daniel’s Yorkshire Detailing Company',
  shortName: 'JD Yorkshire Detailing',
  url: 'https://jdyorkshiredetailingcompany.com',
  tagline: 'Mobile car detailing, brought to your door',
  serviceArea: 'Barnsley based · Yorkshire coverage',
  instagramHandle: 'jackdydc',
  instagramUrl: 'https://www.instagram.com/jackdydc/',
  phone: '07818 611061',
  phoneHref: 'tel:+447818611061',
  email: 'jackdanielsydc@gmail.com',
  // Service-area business: no street address is published.
  locality: 'Barnsley',
  region: 'South Yorkshire', // Postal county of Barnsley, not the coverage area (see coverageArea)
  coverageArea: 'Yorkshire',
  country: 'GB',
  areaServed: ['Barnsley', 'Sheffield', 'Rotherham', 'Doncaster'],
} as const;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/prices', label: 'Prices' },
  { href: '/our-work', label: 'Our Work' },
  { href: '/contact', label: 'Contact' },
] as const;
