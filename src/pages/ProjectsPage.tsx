import { PortfolioFooter } from '../components/PortfolioFooter';
import { ProjectLink } from '../components/ProjectLink';
import { reveal } from '../components/reveal';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { motion } from 'motion/react';
import { PROJECTS } from '../constants';
import { ExternalLink } from 'lucide-react';

export const ProjectsPage = () => {
  const location = useLocation();
  useEffect(() => {
    const previous = sessionStorage.getItem('portfolio-project-return');
    if (previous) {
      sessionStorage.removeItem('portfolio-project-return');
      const link = document.getElementById('project-' + previous);
      link?.scrollIntoView({block:'center', behavior:'instant'});
      link?.focus({ preventScroll: true });
    }
  }, [location.key]);

  return (
    <div className="min-h-screen patterned-section pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-6 space-y-12">
        
        {/* Header */}
        <div className="space-y-5 max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif italic text-6xl md:text-7xl font-light tracking-tight"
          >
            Projects
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 text-lg md:text-xl font-light leading-relaxed"
          >
            Selected work in backend development, full-stack engineering and applied AI. Project details include architecture, tools and links to public repositories where available.
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              {...reveal(index)}
              className="h-full"
            >
              <ProjectLink project={project} id={`project-${project.id}`}
              remember={() => sessionStorage.setItem('portfolio-project-return', project.id)}
              className="glass-card group relative h-full p-5 sm:p-6 rounded-2xl hover:bg-zinc-900/60 hover:border-zinc-700/50 transition-all cursor-pointer flex items-center gap-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-zinc-950 border border-zinc-800 overflow-hidden group-hover:border-zinc-600 transition-colors shadow-inner">
                <img src={'/thumbnails/' + project.id + '.webp'} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
              </div>
              
              <div className="space-y-1 flex-1">
                <h2 className="text-lg font-medium text-zinc-100 group-hover:text-white transition-colors tracking-tight">
                  {project.title}
                </h2>
                <p className="text-sm text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors">
                  {project.description}
                </p>
              </div>

              {/* Hover Indicator */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all translate-x-2 group-hover:translate-x-0">
                <ExternalLink className="w-3 h-3 text-zinc-400" />
              </div>
              </ProjectLink>
            </motion.div>
          ))}
        </div>

        <PortfolioFooter />
      </div>

    </div>
  );
};
