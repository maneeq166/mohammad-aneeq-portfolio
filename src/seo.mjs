// Shared route metadata for the browser and the static build.
export const SITE_URL = 'https://mohammad-aneeq.netlify.app';

export const pages = {
  '/': {
    title: 'Mohammad Aneeq | Software Engineer',
    description: 'Mohammad Aneeq, Software Engineering Intern at Unthinkable Solutions and freelance developer. Explore backend systems, full-stack applications and applied AI projects.',
    socialDescription: 'Software engineer building backend systems, full-stack applications and AI-powered solutions.',
  },
  '/projects': { title: 'Backend, Full-Stack & AI Projects | Mohammad Aneeq', description: 'Explore Mohammad Aneeq’s backend, full-stack and AI engineering projects, including RAG, agentic AI, JamiaConnect, e-commerce, PathPilot and URL Shortener.' },
  '/projects/document-summary-chat-assistant': { title: 'Document Summary & Chat Assistant | Mohammad Aneeq', description: 'Explore a Python and FastAPI document assistant featuring RAG, document summarization, OCR and conversational question answering.', projectName: 'Document Summary and Chat Assistant' },
  '/projects/retail-support-agent': { title: 'Retail Support Agent | Mohammad Aneeq', description: 'A technical assessment project using stateful AI, BM25, vector retrieval and MCP tools for grounded retail support.', projectName: 'Retail Support Agent' },
  '/projects/jamia-connect': { title: 'JamiaConnect | Mohammad Aneeq', description: 'A MERN campus community platform for Jamia Millia Islamia students with real-time chat, academic resources and student blogs.', projectName: 'JamiaConnect' },
  '/projects/handicraft-ecommerce': { title: 'Handicraft E-commerce | Mohammad Aneeq', description: 'A Next.js and Express artisanal marketplace with product management, Razorpay payments and MongoDB.', projectName: 'Handicraft E-commerce' },
  '/projects/pathpilot': { title: 'PathPilot | Mohammad Aneeq', description: 'An AI-powered career platform offering resume analysis, skill extraction, job matching and career advice.', projectName: 'PathPilot' },
  '/projects/url-shortener': { title: 'URL Shortener | Mohammad Aneeq', description: 'A full-stack link management platform built with Node.js, Express and React, featuring custom URLs, QR codes and click analytics.', projectName: 'URL Shortener' },
  '/experience': { title: 'Software Engineering Experience | Mohammad Aneeq', description: 'Mohammad Aneeq’s software engineering internship at Unthinkable Solutions and freelance experience building backend and full-stack applications.' },
  '/education': { title: 'Education | Mohammad Aneeq', description: 'Explore Mohammad Aneeq’s BTech studies at BITS Pilani and Diploma in Computer Engineering at Jamia Millia Islamia.' },
  '/activity': { title: 'Engineering Activity | Mohammad Aneeq', description: 'Explore Mohammad Aneeq’s GitHub contributions and engineering activity.' },
  '/media': { title: 'Films & Music | Mohammad Aneeq', description: 'Explore Mohammad Aneeq’s favourite films and music.' },
  '/resume': { title: 'Resume | Mohammad Aneeq', description: 'View Mohammad Aneeq’s professional software engineering resume.' },
  '/contact': { title: 'Contact | Mohammad Aneeq', description: 'Contact Mohammad Aneeq about software engineering roles, freelance projects and technical partnerships.' },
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
      description: 'Software engineer building backend systems, full-stack applications and AI-powered solutions.',
      jobTitle: ['Software Engineer', 'Software Engineering Intern'],
      worksFor: { '@type': 'Organization', name: 'Unthinkable Solutions' },
      affiliation: { '@type': 'EducationalOrganization', name: 'BITS Pilani' },
      alumniOf: { '@type': 'EducationalOrganization', name: 'Jamia Millia Islamia' },
      knowsAbout: ['Python', 'C#', 'JavaScript', 'TypeScript', 'SQL', 'React', 'Node.js', 'Express', 'Next.js', 'FastAPI', 'ASP.NET Core', 'Entity Framework Core', 'LangChain', 'RAG', 'MCP', 'FAISS', 'Qdrant', 'Git', 'Docker', 'Linux', 'PostgreSQL', 'SQL Server', 'SQLite', 'MongoDB'],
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
        ...(home ? { mainEntity: { '@id': personId } } : page.projectName ? { mainEntity: { '@id': page.url + '#project' } } : { about: { '@id': personId } }),
      },
      ...(page.projectName ? [{
        '@type': 'CreativeWork',
        '@id': page.url + '#project',
        name: page.projectName,
        description: page.description,
        url: page.url,
        creator: { '@id': personId },
        mainEntityOfPage: { '@id': pageId },
      }] : []),
    ],
  };
}
