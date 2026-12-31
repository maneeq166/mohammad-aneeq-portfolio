import { renderToString } from 'react-dom/server';
import { StaticRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { ProjectRoute } from './components/ProjectDetail';
import { PROJECTS } from './constants';
import { ProjectsPage } from './pages/ProjectsPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { EducationPage } from './pages/EducationPage';
import { ActivityPage } from './pages/ActivityPage';
import { MediaPage } from './pages/MediaPage';
import { ResumePage } from './pages/ResumePage';
import { ContactPage } from './pages/ContactPage';
import { AIAssistantSection } from './components/AIAssistantSection';

const routes = {
  '/': Home,
  '/projects': ProjectsPage,
  '/experience': ExperiencePage,
  '/education': EducationPage,
  '/activity': ActivityPage,
  '/media': MediaPage,
  '/resume': ResumePage,
  '/contact': ContactPage,
};

// Render the real page components at build time without browser-only effects.
export function render(path: string) {
  const project = PROJECTS.find(item => path === '/projects/' + item.id);
  const Page = routes[path as keyof typeof routes];
  if (!Page && !project) throw new Error('Unknown prerender route: ' + path);
  return renderToString(
    <StaticRouter location={path}>
      {!project && <Navbar />}
      <main>{project ? <Routes><Route path="/projects/:slug" element={<ProjectRoute />} /></Routes> : <Page />}</main>
      {!project && <AIAssistantSection />}
    </StaticRouter>
  );
}
