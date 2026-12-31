import { memo } from 'react';
import { SKILLS } from '../constants';

export const SkillsSection = memo(() => (
  <section className="section-padding relative h-full" aria-labelledby="skills-heading">
    <h2 id="skills-heading" className="font-serif italic text-4xl md:text-5xl font-light tracking-tight">
      Tech <span className="section-accent not-italic">Stack</span>
    </h2>
    <div className="mt-10 grid gap-7">
      {Object.entries(SKILLS).map(([category, skills]) => (
        <div key={category}>
          <h3 className="mb-3 text-[11px] font-mono uppercase tracking-[0.18em] text-blue-300">{category}</h3>
          <ul className="flex flex-wrap gap-2">
            {skills.map(skill => (
              <li key={skill} className="rounded-full border border-blue-300/15 bg-blue-400/5 px-3 py-1 text-[13px] text-zinc-200">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
));
