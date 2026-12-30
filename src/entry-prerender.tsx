import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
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
  const Page = routes[path as keyof typeof routes];
  if (!Page) throw new Error('Unknown prerender route: ' + path);
  return renderToString(
    <StaticRouter location={path}>
      <Navbar />
      <div><Page /></div>
      <AIAssistantSection />
    </StaticRouter>
  );
}
