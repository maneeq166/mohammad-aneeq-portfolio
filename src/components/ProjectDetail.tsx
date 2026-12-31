import { memo, useEffect, useRef, useCallback } from 'react';
import { Link, useNavigate, useLocation, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Github, 
  ExternalLink,
  ChevronLeft,
} from 'lucide-react';
import { PROJECTS, Project } from '../constants';

export const ProjectDetail = memo(({ project, onClose }: { project: Project; onClose: () => void }) => {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    window.scrollTo(0, 0);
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
                Live URL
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
          <h1 ref={heading} tabIndex={-1} className="outline-none text-5xl md:text-7xl font-bold text-white tracking-tight">
            {project.title}
          </h1>
          
          <div className="aspect-video rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800/50 shadow-2xl">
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
            <h2 className="text-2xl font-bold text-white">Overview</h2>
          </div>
          <div className="space-y-6">
            <p className="text-lg text-zinc-400 leading-relaxed font-light">
              {project.longDescription}
            </p>
            <div className="p-6 bg-blue-500/5 rounded-xl border border-blue-500/20 text-blue-400 text-base font-light leading-relaxed italic">
              &ldquo;{project.summary}&rdquo;
            </div>
          </div>
        </section>

        {/* Technologies Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white">Technologies</h2>
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {project.tags.map(tag => (
              <li key={tag} className="flex items-center gap-3 text-zinc-400 group">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50 group-hover:bg-blue-400 transition-colors" />
                <span className="text-sm font-light group-hover:text-zinc-200 transition-colors">{tag}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Features Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white">Features</h2>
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
          <h2 className="text-2xl font-bold text-white">Development and Challenges</h2>
          <p className="text-lg text-zinc-400 leading-relaxed font-light">
            {project.architecture}
          </p>
        </section>

        {/* Footer Info */}
        <div className="pt-20 border-t border-zinc-800/50 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-6 text-[10px] font-mono text-zinc-400 uppercase tracking-[0.2em]">
            <span>Portfolio built with:</span>
            <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-6">
              <div className="flex items-center gap-2 group">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400 group-hover:scale-125 transition-transform" />
                <span className="group-hover:text-zinc-300 transition-colors">React</span>
              </div>
              <div className="flex items-center gap-2 group">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 group-hover:scale-125 transition-transform" />
                <span className="group-hover:text-zinc-300 transition-colors">Tailwind</span>
              </div>
              <div className="flex items-center gap-2 group">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-400 group-hover:scale-125 transition-transform" />
                <span className="group-hover:text-zinc-300 transition-colors">Motion</span>
              </div>
              <div className="flex items-center gap-2 group">
                <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 group-hover:scale-125 transition-transform" />
                <span className="group-hover:text-zinc-300 transition-colors">Vite</span>
              </div>
            </div>
          </div>
          
          <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-[0.2em]">
            Copyright © Mohammad Aneeq 2025 All rights Reserved
          </div>
        </div>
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
