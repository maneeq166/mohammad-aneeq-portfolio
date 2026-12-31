import { memo } from 'react';
import { motion } from 'motion/react';
import { reveal } from './reveal';

export const AboutMeStacked = memo(() => {
  return (
    <section className="w-full py-20 md:py-24 border-b border-zinc-800/50 bg-[#050505]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-[10px] font-mono uppercase tracking-[0.4em] text-blue-300 font-medium">
                About Me
              </h2>
              <div className="space-y-6">
                <motion.p {...reveal()} className="text-2xl md:text-3xl text-zinc-100 font-light leading-snug">
                  I am a <span className="font-serif italic text-blue-200">Software Engineering Intern</span> at <span className="bio-accent">Unthinkable Solutions</span> and a computer science student at <span className="bio-accent">BITS Pilani</span>.
                </motion.p>
                <motion.p {...reveal(1)} className="text-zinc-300 text-lg font-light leading-relaxed">
                  I develop APIs in Python and C# and build tools for document search and summarisation. Since 2023, I have also delivered web applications and automation tools for freelance clients.
                </motion.p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
