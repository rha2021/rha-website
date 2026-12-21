// Business details used across the whole site. Change them here, once.
export const site = {
  name: 'Right Hand Assistance',
  url: 'https://www.righthandassistance.com',
  founder: 'Jasmine Marsh',
  email: 'hello@righthandassistance.com',
  phone: '0455 625 354',
  phoneIntl: '+61455625354',
  town: 'Geraldton',
  state: 'WA',
  stateLong: 'Western Australia',
  postcode: '6530',
  hours: '9am to 4pm, Western Australian time',
  booking: 'https://bit.ly/bookwithjaz',
  auditor: 'https://ai-search-visibility-auditor.vercel.app',
  requestJob:
    'https://docs.google.com/forms/d/e/1FAIpQLScYxJc9Jq-5nE-tLLfgRw8cTJ4xRCg3mP4lXZ7wPW1DD7Pt7Q/viewform',
  blog: 'https://insights.righthandassistance.com/insights-right-hand-assistance',
  facebook: 'https://www.facebook.com/rhassistance',
  instagram: 'https://www.instagram.com/righthandassistance/',
  abn: '19 915 795 085',
};

export const services = [
  {
    slug: 'documents',
    title: 'Documents, designed to share',
    short: 'Workbooks, guides, slides and templates that look as good as what’s in them.',
    img: '/img/rha-documents.jpg',
    alt: 'Illustration of a workbook, a checklist and a slide',
  },
  {
    slug: 'online-courses',
    title: 'Online courses, ready to sell',
    short: 'You bring the content. We design it, build it and get it online.',
    img: '/img/rha-courses.jpg',
    alt: 'Illustration of an online course page with a video and a list of lessons',
  },
  {
    slug: 'reports',
    title: 'Reports, from data to story',
    short: 'Surveys, spreadsheets and scattered notes, turned into something people will read.',
    img: '/img/rha-reports.jpg',
    alt: 'Illustration of survey answers becoming an annual report with a chart',
  },
  {
    slug: 'repeat-jobs',
    title: 'Repeat jobs, off your plate',
    short: 'The forms, follow-up emails, filing and updates that eat your afternoons.',
    img: '/img/rha-repeatjobs.jpg',
    alt: 'Illustration of a form, an email and a ticked checklist joined by arrows',
  },
];

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Work with me',
    href: '/work-with-me',
    children: services.map((s) => ({ label: s.title, href: `/work-with-me/${s.slug}` })),
  },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Insights | Blog', href: site.blog, external: true },
  { label: 'Contact', href: '/contact' },
];
