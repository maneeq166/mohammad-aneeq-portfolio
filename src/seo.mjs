// Shared route metadata for the browser and the static build.
export const SITE_URL = 'https://mohammad-aneeq.netlify.app';

export const pages = {
  '/': {
    title: 'Mohammad Aneeq | Full-Stack Developer',
    description: 'Mohammad Aneeq, Full-Stack Developer and Software Engineering Intern at Unthinkable Solutions. Explore backend projects, technical skills and experience.',
    socialDescription: 'Full-stack developer building scalable web applications and backend systems.',
  },
  '/projects': { title: 'Full-Stack & Backend Projects | Mohammad Aneeq', description: 'Explore Mohammad Aneeq’s projects: JamiaConnect, a scalable URL shortener, an e-commerce marketplace and the AI-powered PathPilot platform.' },
  '/experience': { title: 'Software Engineering Experience | Mohammad Aneeq', description: 'Mohammad Aneeq’s software engineering internship at Unthinkable Solutions and freelance experience building backend and full-stack applications.' },
  '/education': { title: 'Education | Mohammad Aneeq', description: 'Explore Mohammad Aneeq’s BTech studies at BITS Pilani and Diploma in Computer Engineering at Jamia Millia Islamia.' },
  '/activity': { title: 'Engineering Activity | Mohammad Aneeq', description: 'Explore Mohammad Aneeq’s GitHub contributions and engineering activity.' },
  '/media': { title: 'Media | Mohammad Aneeq', description: 'Explore Mohammad Aneeq’s favorite cinema and music.' },
  '/resume': { title: 'Resume | Mohammad Aneeq', description: 'View Mohammad Aneeq’s professional software engineering resume.' },
  '/contact': { title: 'Contact | Mohammad Aneeq', description: 'Contact Mohammad Aneeq about engineering challenges and technical collaborations.' },
};

export function getPageSeo(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (!Object.hasOwn(pages, path)) return undefined;
  const page = pages[path];
  return {
    ...page,
    socialDescription: page.socialDescription || page.description,
    url: SITE_URL + (path === '/' ? '/' : path + '/'),
  };
}


// Use stable IDs to connect the personal profile, site and each canonical page.
export function getStructuredData(pathname) {
  const page = getPageSeo(pathname);
  if (!page) return undefined;
  const home = page.url === SITE_URL + '/';
  const personId = SITE_URL + '/#person';
  const siteId = SITE_URL + '/#website';
  const pageId = page.url + '#webpage';
  const person = {
    '@type': 'Person',
    '@id': personId,
    name: 'Mohammad Aneeq',
    url: SITE_URL + '/',
    ...(home ? {
      description: 'Full-stack developer building scalable web applications and backend systems.',
      jobTitle: ['Full-Stack Developer', 'Software Engineering Intern'],
      worksFor: { '@type': 'Organization', name: 'Unthinkable Solutions' },
      affiliation: { '@type': 'EducationalOrganization', name: 'BITS Pilani' },
      alumniOf: { '@type': 'EducationalOrganization', name: 'Jamia Millia Islamia' },
      knowsAbout: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'React', 'Node.js', 'Express', 'Next.js', 'FastAPI', 'Git', 'Docker', 'Linux', 'PostgreSQL', 'Redis', 'MongoDB'],
      sameAs: [
        'https://github.com/maneeq166',
        'https://linkedin.com/in/mohammad-aneeq',
      ],
      mainEntityOfPage: { '@id': pageId },
    } : {}),
  };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      person,
      {
        '@type': 'WebSite',
        '@id': siteId,
        name: 'Mohammad Aneeq',
        url: SITE_URL + '/',
        inLanguage: 'en',
        about: { '@id': personId },
      },
      {
        '@type': home ? 'ProfilePage' : 'WebPage',
        '@id': pageId,
        url: page.url,
        name: page.title,
        description: page.description,
        inLanguage: 'en',
        isPartOf: { '@id': siteId },
        ...(home ? { mainEntity: { '@id': personId } } : { about: { '@id': personId } }),
      },
    ],
  };
}
