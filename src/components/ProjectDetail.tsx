import { PortfolioFooter } from './PortfolioFooter';
import { memo, useEffect, useRef, useCallback } from 'react';
import { Link, useNavigate, useLocation, useParams } from 'react-router-dom';
import { TechMark } from './TechMark';
import { enterProject } from './ProjectLink';
import { reveal } from './reveal';
import { motion, useScroll } from 'motion/react';
import { 
  Github, 
  ExternalLink,
  ChevronLeft,
} from 'lucide-react';
import { PROJECTS, Project } from '../constants';

export const ProjectDetail = memo(({ project, onClose }: { project: Project; onClose: () => void }) => {
  const { state } = useLocation();
  const index = PROJECTS.indexOf(project);
  const adjacent = [PROJECTS.at(index - 1)!, PROJECTS[(index + 1) % PROJECTS.length]];
  const image = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    window.scrollTo({top: 0, behavior: 'instant'});
    if (image.current) enterProject(project.id, image.current);
    heading.current?.focus({ preventScroll: true });
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose, project.id]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#050505]"
    >
      {/* Top Navigation Bar */}
      <div className="sticky top-0 z-20 bg-[#050505]/80 backdrop-blur-md border-b border-zinc-800/50">
        <motion.div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-blue-400" style={{scaleX: scrollYProgress}} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 min-h-16 py-3 flex flex-wrap gap-3 items-center justify-between">
          <button 
            onClick={onClose}
            className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm font-medium"
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            {project.demo && (
              <a 
                href={project.demo} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 transition-all text-xs font-medium"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Live Demo
              </a>
            )}
            {project.github && (
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 transition-all text-xs font-medium"
              >
                <Github className="w-3.5 h-3.5" />
                {project.githubBackend ? "GitHub Frontend" : project.id === "handicraft-ecommerce" ? "GitHub Backend" : "GitHub"}
              </a>
            )}
            {project.githubBackend && (
              <a href={project.githubBackend} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 transition-all text-xs font-medium">
                <Github className="w-3.5 h-3.5" /> GitHub Backend
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-20 space-y-16">
        {/* Header Section */}
        <div className="space-y-8">
          <h1 ref={heading} tabIndex={-1} className="outline-none text-4xl sm:text-5xl md:text-7xl font-serif italic font-normal text-zinc-100 tracking-tight text-balance">
            {project.title}
          </h1>
          
          <div ref={image} className="origin-top-left aspect-video rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800/50 shadow-2xl">
            <img
              src={project.image}
              alt={project.imageAlt || project.title}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Overview Section */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-medium text-blue-200">Overview</h2>
          </div>
          <div className="space-y-6">
            <p className="text-lg text-zinc-400 leading-relaxed font-light">
              {project.longDescription}
            </p>
            <div className="p-6 bg-blue-500/5 rounded-xl border border-blue-500/20 text-blue-200 text-base leading-relaxed">
              {project.summary}
            </div>
          </div>
        </section>

        {/* Technologies Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-medium text-blue-200">Tech Stack</h2>
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {project.tags.map((tag, i) => (
              <motion.li {...reveal(i)} key={tag} className="tech-tag flex items-center gap-3 text-zinc-400 group">
                <TechMark name={tag} />
                <span className="text-sm font-light group-hover:text-zinc-200 transition-colors">{tag}</span>
              </motion.li>
            ))}
          </ul>
        </section>

        {/* Features Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-medium text-blue-200">Features</h2>
          <ul className="space-y-4">
            {project.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-4 text-zinc-400">
                <div className="mt-2 w-1 h-1 rounded-full bg-zinc-600 shrink-0" />
                <span className="text-base font-light leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Development Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-medium text-blue-200">Architecture</h2>
          <p className="text-lg text-zinc-400 leading-relaxed font-light">
            {project.architecture}
          </p>
        </section>

        <nav aria-label="Browse projects" className="grid gap-3 sm:grid-cols-2">
          {adjacent.map((item, i) => (
            <Link key={item.id} to={'/projects/' + item.id} replace state={state}
              className={'glass-card rounded-2xl p-5 ' + (i ? 'text-right' : '')}>
              <span className="block mb-2 text-xs font-mono text-blue-300">{i ? 'Next project →' : '← Previous project'}</span>
              {item.title}
            </Link>
          ))}
        </nav>
        <PortfolioFooter />
      </div>
    </motion.div>
  );
});

export function ProjectRoute() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const project = PROJECTS.find(item => item.id === slug);
  const close = useCallback(() => {
    if (location.state?.fromProjects) navigate(-1);
    else navigate('/projects', { replace: true });
  }, [navigate, location.state]);
  if (!project) return <div className="min-h-screen bg-[#050505] p-24 text-white"><h1>Project not found</h1><Link to="/projects" className="text-blue-400 underline">Back to projects</Link></div>;
  return <ProjectDetail project={project} onClose={close} />;
}
