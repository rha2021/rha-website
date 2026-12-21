// Structured data: labels that tell search engines and AI tools who the business is.
import { site, services } from './site.js';

export const orgId = `${site.url}/#business`;
export const personId = `${site.url}/about#jasmine`;

export const business = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': orgId,
  name: site.name,
  url: `${site.url}/`,
  logo: `${site.url}/img/submark-olive.png`,
  image: `${site.url}/img/og.jpg`,
  description:
    'Right Hand Assistance is a small team in Geraldton, Western Australia, led by Jasmine Marsh. We turn consultants’, coaches’ and not-for-profits’ expertise into finished documents, online courses and reports, and take repeat admin and technology jobs off their plate.',
  slogan: 'The bridge between small business and technology.',
  email: site.email,
  telephone: site.phoneIntl,
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.town,
    addressRegion: site.state,
    postalCode: site.postcode,
    addressCountry: 'AU',
  },
  areaServed: { '@type': 'Country', name: 'Australia' },
  founder: { '@id': personId },
  priceRange: 'A$72–A$115 per hour',
  currenciesAccepted: 'AUD',
  sameAs: [site.facebook, site.instagram],
  knowsAbout: [
    'Document design',
    'Online course design and set-up',
    'Survey design and reporting',
    'Data analysis and reporting',
    'Canva templates',
    'Course platforms such as Thinkific, Tekmatix and Kajabi',
    'Using AI tools such as Claude and ChatGPT in small businesses',
    'File organisation in Google Drive and OneDrive',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: [
      ...services.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.title,
          description: s.short,
          url: `${site.url}/work-with-me/${s.slug}`,
        },
      })),
      {
        '@type': 'Offer',
        price: '249',
        priceCurrency: 'AUD',
        itemOffered: {
          '@type': 'Service',
          name: 'AI check-up',
          description:
            'We look at how you use AI now, then show you where it’s saving you time, where it isn’t and what to fix.',
          url: `${site.url}/pricing#one-off`,
        },
      },
      {
        '@type': 'Offer',
        price: '249',
        priceCurrency: 'AUD',
        itemOffered: {
          '@type': 'Service',
          name: 'Old-School Filing, New-School System',
          description:
            'A filing system set up with you on your computer, Google Drive or OneDrive, so your team and your AI tools find the right file.',
          url: `${site.url}/pricing#one-off`,
        },
      },
    ],
  },
};

export const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': personId,
  name: site.founder,
  jobTitle: 'Founder',
  description:
    'Founder of Right Hand Assistance. Background in graphic design, administration, retail and hospitality, with 8+ years’ experience.',
  worksFor: { '@id': orgId },
  image: `${site.url}/img/rha-jasmine-steps.jpg`,
  url: `${site.url}/about`,
  homeLocation: { '@type': 'Place', name: 'Geraldton, Western Australia' },
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', name: 'Business Diploma' },
    { '@type': 'EducationalOccupationalCredential', name: 'Certificates from Anthropic’s courses on Claude' },
  ],
  award: 'Virtual Assistant of the Year nominee',
};

export const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  url: `${site.url}/`,
  name: site.name,
  publisher: { '@id': orgId },
  inLanguage: 'en-AU',
};

export function breadcrumbs(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}

export function serviceSchema(s, description) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.title,
    description,
    url: `${site.url}/work-with-me/${s.slug}`,
    provider: { '@id': orgId },
    areaServed: { '@type': 'Country', name: 'Australia' },
    image: `${site.url}${s.img}`,
  };
}
