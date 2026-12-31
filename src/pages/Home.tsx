import { useEffect } from 'react';
import { Link, useLocation, useNavigationType } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Hero } from '../components/Hero';
import { AboutMeStacked } from '../components/AboutMeStacked';
import { ExperienceSection } from '../components/ExperienceSection';
import { EducationSection } from '../components/EducationSection';
import { SkillsSection } from '../components/SkillsSection';
import { GitHubActivity } from '../components/GitHubActivity';
import { ContactSection } from '../components/ContactSection';
import { Marquee } from '../components/Marquee';
import { PROJECTS } from '../constants';

const featured = PROJECTS.filter(project =>
  ['document-summary-chat-assistant', 'jamia-connect', 'handicraft-ecommerce'].includes(project.id)
);

let lastFeatured: { key: string; id: string } | undefined;

function FeaturedProjects() {
  const { key } = useLocation();
  const navigation = useNavigationType();
  useEffect(() => {
    if (navigation !== 'POP' || lastFeatured?.key !== key) return;
    const link = document.getElementById('featured-' + lastFeatured.id);
    lastFeatured = undefined;
    link?.scrollIntoView({ block: 'center', behavior: 'instant' });
    link?.focus({ preventScroll: true });
  }, [key, navigation]);
  return (
    <ul className="divide-y divide-blue-300/15">
      {featured.map(project => (
        <li key={project.id}>
          <Link to={'/projects/' + project.id} state={{ fromProjects: true }}
            id={'featured-' + project.id}
            onClick={event => {
              if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                lastFeatured = { key, id: project.id };
              }
            }}
            className="group flex items-center gap-4 py-5">
            <img src={project.image} loading="lazy" decoding="async" width="56" height="56" alt=""
              className="size-14 shrink-0 rounded-xl border border-blue-300/20 object-cover" />
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-medium group-hover:text-blue-200">{project.title}</h3>
              <p className="mt-1 text-sm text-zinc-400">{project.tags.slice(0, 3).join(' · ')}</p>
            </div>
            <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-blue-300 transition-transform group-hover:-translate-y-0.5" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export const Home = () => (
  <div className="relative">
    <Hero />
    <div id="about"><AboutMeStacked /></div>
    <section id="projects" className="section-padding patterned-section relative grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
      <div className="space-y-6">
        <h2 className="font-serif italic text-5xl md:text-7xl font-light tracking-tight">
          Selected <span className="section-accent not-italic">Projects</span>
        </h2>
        <p className="max-w-lg text-lg text-zinc-300 font-light leading-relaxed">
          I have built a document search assistant, a campus platform for JMI students and a marketplace for handcrafted products.
        </p>
        <Link to="/projects" className="inline-flex items-center gap-3 rounded-xl border border-blue-300/25 bg-blue-500/5 px-5 py-3 text-sm font-medium text-blue-100 transition-colors hover:bg-blue-500/15">
          View All Projects <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <FeaturedProjects />
    </section>
    <Marquee text="Full-Stack Engineering •" />
    <ExperienceSection />
    <div id="foundation" className="border-y border-blue-300/10">
      <div className="foundation-layout mx-auto grid max-w-7xl lg:grid-cols-[0.9fr_1.1fr]">
        <EducationSection />
        <SkillsSection />
      </div>
    </div>
    <GitHubActivity />
    <Marquee text="Available for new projects •" speed={30} />
    <ContactSection />
  </div>
);
