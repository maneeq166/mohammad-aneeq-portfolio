import { motion } from 'motion/react';
import { reveal } from './reveal';
import { memo } from 'react';
import { EDUCATION } from '../constants';

export const EducationSection = memo(() => {
  return (
    <section id="education" className="section-padding relative overflow-hidden h-full">
      <div className="absolute bottom-0 right-0 w-[50%] h-[50%] bg-blue-500/5 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="space-y-10 relative z-10">
        <div className="space-y-4">
          <h2 className="font-serif italic text-4xl md:text-5xl font-light text-zinc-100 tracking-tight">
            Education
          </h2>
        </div>

        <div className="space-y-8">
          {EDUCATION.map((edu, i) => (
            <motion.div {...reveal(i)} key={i} className="education-card p-5 sm:p-7 glass-card rounded-2xl border-zinc-800/50 space-y-4 group">
              <div className="flex items-center gap-3">
                <img src={edu.institution === 'BITS Pilani' ? '/bits.webp' : '/jmi.webp'} loading="lazy" width="48" height="48" alt="" className="size-12 shrink-0 rounded-xl bg-white object-contain p-1" />
                <div className="flex flex-wrap items-baseline justify-between grow gap-x-3 gap-y-1">
                <h3 className="font-serif italic text-2xl font-normal text-zinc-100 group-hover:text-blue-400 transition-colors">{edu.institution}</h3>
                <span className="text-[11px] font-mono text-blue-200 uppercase tracking-widest">{edu.period}</span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-zinc-300 text-base">{edu.degree}</p>
                <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">{edu.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});
