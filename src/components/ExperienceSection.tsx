import { memo, useRef } from 'react';
import { reveal } from './reveal';
import { motion, useScroll, useReducedMotion } from 'motion/react';
import { EXPERIENCES } from '../constants';

export const ExperienceSection = memo(() => {
  const timeline = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: timeline, offset: ['start 75%', 'end 75%'] });
  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[30%] h-[30%] bg-blue-500/5 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="space-y-12 relative z-10">
        <div className="space-y-4">
          <h2 className="font-serif italic text-5xl md:text-7xl font-light text-zinc-100 tracking-tight">
            Work <span className="section-accent not-italic">Experience</span>
          </h2>
        </div>

        <div ref={timeline} className="relative grid gap-16 border-l border-blue-400/20">
          <motion.div aria-hidden="true" style={{scaleY: reduced ? 1 : scrollYProgress}}
            className="absolute -left-px inset-y-0 w-px origin-top bg-linear-to-b from-blue-300 to-blue-600" />
          {EXPERIENCES.map((exp, i) => (
            <motion.div 
              key={i} 
              {...reveal()}
              className="relative pl-5 md:pl-10 group"
            >
              <motion.div initial={{scale: 0.5}} whileInView={{scale: 1}} viewport={{once:true}} className="absolute left-[-4px] top-3 w-2 h-2 rounded-full bg-blue-300 ring-4 ring-blue-400/10 group-hover:bg-blue-500 group-hover:shadow-[0_0_10px_rgba(59,130,246,0.5)] transition-all duration-500" />
              
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="space-y-3">
                  <h3 className="font-serif italic text-3xl font-light text-zinc-100 group-hover:text-blue-400 transition-colors">
                    {exp.role}
                  </h3>
                  <p className="flex items-center gap-2.5 text-zinc-300 font-medium text-lg">
                    {exp.company === 'Unthinkable Solutions' && <img alt="" src="/employer.webp" width="26" height="26" loading="lazy" className="rounded-md" />}
                    {exp.company}</p>
                </div>
                <span className="self-start text-[11px] font-mono text-blue-200 bg-blue-400/5 border border-blue-400/20 px-4 py-2 rounded-full uppercase tracking-widest shrink-0">
                  {exp.period.includes('Present') && <span className="current-dot" aria-hidden="true" />}{exp.period}
                </span>
              </div>

              <div className="mt-6 grid md:grid-cols-2 gap-4">
                {exp.description.map((item, j) => (
                  <motion.div {...reveal(j)} key={j} className="glass-card flex gap-3 p-5 sm:p-6 rounded-2xl last:odd:md:col-span-2">
                    <div className="mt-2 w-1 h-1 rounded-full bg-blue-300 shrink-0" />
                    <p className="text-zinc-300 text-[15px] leading-relaxed">
                      {item}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});
