// Shared route metadata for the browser and the static build.
export const SITE_URL = 'https://mohammad-aneeq.netlify.app';

export const pages = {
  '/': {
    title: 'Mohammad Aneeq | Full-Stack Developer',
    description: 'Full-stack developer building scalable web applications and backend systems. Explore projects, experience, and skills.',
    socialDescription: 'Full-stack developer building scalable web applications and backend systems.',
  },
  '/projects': { title: 'Projects | Mohammad Aneeq', description: 'Explore Mohammad Aneeq’s full-stack and backend software development projects.' },
  '/experience': { title: 'Experience | Mohammad Aneeq', description: 'Explore Mohammad Aneeq’s professional software engineering and freelance experience.' },
  '/education': { title: 'Education | Mohammad Aneeq', description: 'Explore Mohammad Aneeq’s academic background at BITS Pilani and Jamia Millia Islamia.' },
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
