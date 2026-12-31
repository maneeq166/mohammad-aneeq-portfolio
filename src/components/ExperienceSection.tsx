import { memo } from 'react';
import { motion } from 'motion/react';
import { EXPERIENCES } from '../constants';

export const ExperienceSection = memo(() => {
  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[30%] h-[30%] bg-blue-500/5 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="space-y-12 relative z-10">
        <div className="space-y-4">
          <h2 className="font-serif italic text-5xl md:text-7xl font-light text-zinc-100 tracking-tight">
            Work <span className="section-accent not-italic">Experience</span>
          </h2>
        </div>

        <div className="space-y-16">
          {EXPERIENCES.map((exp, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative pl-5 md:pl-10 border-l border-blue-400/25 group"
            >
              <div className="absolute left-[-4px] top-3 w-2 h-2 rounded-full bg-blue-300 ring-4 ring-blue-400/10 group-hover:bg-blue-500 group-hover:shadow-[0_0_10px_rgba(59,130,246,0.5)] transition-all duration-500" />
              
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="space-y-3">
                  <h3 className="font-serif italic text-3xl font-light text-zinc-100 group-hover:text-blue-400 transition-colors">
                    {exp.role}
                  </h3>
                  <p className="text-zinc-400 font-medium text-lg">{exp.company}</p>
                </div>
                <span className="self-start text-[11px] font-mono text-blue-200 bg-blue-400/5 border border-blue-400/20 px-4 py-2 rounded-full uppercase tracking-widest shrink-0">
                  {exp.period}
                </span>
              </div>

              <div className="mt-6 grid md:grid-cols-2 gap-4">
                {exp.description.map((item, j) => (
                  <div key={j} className="glass-card flex gap-3 p-5 sm:p-6 rounded-2xl last:odd:md:col-span-2">
                    <div className="mt-2 w-1 h-1 rounded-full bg-blue-300 shrink-0" />
                    <p className="text-zinc-300 text-[15px] leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});
