import { memo, useRef, type MouseEvent } from "react";
import { motion, useReducedMotion, useScroll, useTransform, useMotionValue, useSpring } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { WavyBackground } from "./ui/wavy-background";
import { MagneticButton } from "./ui/magnetic-button";

const WAVE_COLORS = ["#3b82f6", "#60a5fa", "#2563eb", "#93c5fd", "#1d4ed8"];



export const Hero = memo(() => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const hintOpacity = useTransform(scrollY, y => y > 0 ? 0 : 1);
  const reduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { damping: 30, stiffness: 120 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: MouseEvent) => {
    if (!containerRef.current || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const { left, top, width, height } =
      containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width;
    const y = (e.clientY - top) / height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const spotlightX = useTransform(mouseXSpring, [0, 1], [-160, 160]);
  const spotlightY = useTransform(mouseYSpring, [0, 1], [-100, 100]);
  const waveTextX = useTransform(mouseXSpring, [0, 1], [-12, 12]);
  const waveTextY = useTransform(mouseYSpring, [0, 1], [-6, 6]);

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#050505] px-5 py-24 sm:px-6 lg:px-10"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <WavyBackground
          fillContainer
          colors={WAVE_COLORS}
          waveOpacity={0.12}
          blur={20}
          speed="slow"
          backgroundFill="#050505"
        />

        <motion.div
          style={{
            translateX: spotlightX,
            translateY: spotlightY,
            x: "-50%",
            y: "-50%",
          }}
          className="absolute left-1/2 top-1/2 w-[800px] h-[800px] bg-blue-500/5 blur-[160px] rounded-full"
        />

        <div className="hero-pattern absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <motion.div
          initial={false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
          className="hero-frame group relative overflow-hidden rounded-2xl border border-zinc-800/50 px-5 py-12 transition-colors duration-700 hover:border-zinc-700/80 sm:px-10 sm:py-16 md:px-16 md:py-20 lg:px-24 lg:py-24"
        >
          <div className="flex flex-col items-center text-center">
            <div className="space-y-5">
              <h1 className="font-serif text-[clamp(2.05rem,10.5vw,3rem)] font-light italic leading-[1.05] tracking-tight text-zinc-100 sm:text-6xl md:text-7xl lg:text-8xl">
                <span className="name-reveal"><span>Mohammad Aneeq</span></span>{' '}
                <motion.span
                  className="hero-wave-text mt-3 block bg-clip-text font-instrument-serif text-[clamp(1.9rem,9vw,2.25rem)] font-normal not-italic tracking-tight text-transparent sm:text-5xl md:text-6xl lg:text-7xl"
                  style={{
                    x: waveTextX,
                    y: waveTextY,
                  }}
                >
                  Software Engineer
                </motion.span>
              </h1>
            </div>

            <motion.p
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mx-auto mt-8 max-w-2xl text-balance text-base font-light leading-relaxed text-zinc-200 md:text-lg"
            >
              I build backend systems, full-stack applications and AI-powered solutions.
            </motion.p>

            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap sm:items-start"
            >
              <div className="flex flex-col items-center gap-3">
                <MagneticButton strength={0.35} maxDistance={48}>
                  <Link
                    to="/contact#enquiry"
                    className="inline-flex min-h-11 w-52 items-center justify-center gap-2 rounded-xl primary-action bg-linear-to-b from-blue-600 to-blue-700 px-5 py-2.5 text-sm font-medium text-white ring-1 ring-white/20 ring-inset transition-transform duration-150 active:scale-[0.98] sm:w-auto"
                  >
                    Discuss Your Project
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </MagneticButton>
              </div>
              <MagneticButton strength={0.25} maxDistance={40}>
                <Link
                  to="/resume"
                  className="inline-flex min-h-11 w-52 items-center justify-center rounded-xl border border-blue-300/25 bg-zinc-950/80 px-5 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-zinc-100 sm:w-auto"
                >
                  View Resume
                </Link>
              </MagneticButton>
            </motion.div>
          </div>

          <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-blue-300/40 rounded-tl-2xl" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-blue-300/40 rounded-tr-2xl" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-blue-300/40 rounded-bl-2xl" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-blue-300/40 rounded-br-2xl" />
        </motion.div>
      </div>

      <motion.div
        aria-hidden="true"
        style={{ opacity: hintOpacity }}
        className="hero-scroll pointer-events-none absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 text-center transition-opacity duration-150 sm:block"
      >
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={reduceMotion ? { duration: 0 } : { delay: 1.5, duration: 1 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="h-12 w-px bg-linear-to-b from-zinc-800 to-transparent" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
            Scroll to explore
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
});
