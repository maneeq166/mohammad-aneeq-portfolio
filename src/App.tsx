import { useState, useEffect, useLayoutEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { ArrowUp } from 'lucide-react';
import { getPageSeo, getStructuredData } from './seo.mjs';

const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then(m => ({ default: m.ProjectsPage })));
const ProjectRoute = lazy(() => import('./components/ProjectDetail').then(m => ({ default: m.ProjectRoute })));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage').then(m => ({ default: m.ExperiencePage })));
const EducationPage = lazy(() => import('./pages/EducationPage').then(m => ({ default: m.EducationPage })));
const ActivityPage = lazy(() => import('./pages/ActivityPage').then(m => ({ default: m.ActivityPage })));
const MediaPage = lazy(() => import('./pages/MediaPage').then(m => ({ default: m.MediaPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const ResumePage = lazy(() => import('./pages/ResumePage').then(m => ({ default: m.ResumePage })));
const AIAssistantSection = lazy(() => import('./components/AIAssistantSection').then(m => ({ default: m.AIAssistantSection })));

const PageLoader = () => (
  <div className="min-h-screen bg-[#050505] flex items-center justify-center">
    <div className="crystal-loader">
      <div className="crystal" />
      <div className="crystal" />
      <div className="crystal" />
      <div className="crystal" />
      <div className="crystal" />
      <div className="crystal" />
    </div>
  </div>
);

// Keep head metadata consistent during client-side navigation.
function PageMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = getPageSeo(pathname);
    if (!page) return;
    document.title = page.title;
    const fields = [
      ['meta[name="description"]', page.description],
      ['meta[property="og:title"]', page.title],
      ['meta[property="og:description"]', page.socialDescription],
      ['meta[property="og:url"]', page.url],
      ['meta[name="twitter:title"]', page.title],
      ['meta[name="twitter:description"]', page.socialDescription],
    ];
    for (const [selector, value] of fields) {
      document.querySelector(selector)?.setAttribute('content', value);
    }
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', page.url);
    const structuredData = document.getElementById('structured-data');
    if (structuredData) structuredData.textContent = JSON.stringify(getStructuredData(pathname));
  }, [pathname]);

  return null;
}

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'auto' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisible = () => {
      setVisible(window.scrollY > 500);
    };
    window.addEventListener('scroll', toggleVisible, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisible);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'auto' })}
          className="fixed bottom-8 left-8 z-[100] w-12 h-12 bg-zinc-900 border border-zinc-800 text-zinc-400 rounded-full flex items-center justify-center hover:text-white hover:border-zinc-700 transition-all shadow-2xl"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
      >
        <Suspense fallback={<PageLoader />}>
          <ScrollHandler />
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectRoute />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/education" element={<EducationPage />} />
            <Route path="/activity" element={<ActivityPage />} />
            <Route path="/media" element={<MediaPage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

function AppContent() {
  const { pathname } = useLocation();
  const isProject = /^\/projects\/[^/]+\/?$/.test(pathname);
  return (
    <>
      <PageMetadata />
      <CustomCursor />
      {!isProject && <Navbar />}
      <main><AnimatedRoutes /></main>
      {!isProject && <BackToTop />}
      {!isProject && <Suspense fallback={null}>
        <AIAssistantSection />
      </Suspense>}
    </>
  );
}

export default function App() {
  return <Router><MotionConfig reducedMotion="user"><AppContent /></MotionConfig></Router>;
}
