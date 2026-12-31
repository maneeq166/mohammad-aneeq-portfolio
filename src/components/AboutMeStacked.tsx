import { memo } from 'react';
import { motion } from 'motion/react';

export const AboutMeStacked = memo(() => {
  return (
    <section className="w-full py-20 md:py-24 border-b border-zinc-800/50 bg-[#050505]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2 className="text-[10px] font-mono uppercase tracking-[0.4em] text-blue-300 font-medium">
                About Me
              </h2>
              <div className="space-y-6">
                <p className="text-2xl md:text-3xl text-zinc-100 font-light leading-snug">
                  I am a <span className="font-serif italic text-blue-200">Software Engineering Intern</span> at Unthinkable Solutions and a computer science student at BITS Pilani.
                </p>
                <p className="text-zinc-300 text-lg font-light leading-relaxed">
                  I develop APIs in Python and C# and build tools for document search and summarisation. Since 2023, I have also delivered web applications and automation tools for freelance clients.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
});
