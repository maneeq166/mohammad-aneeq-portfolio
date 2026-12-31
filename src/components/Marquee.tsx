import { memo, useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

export const Marquee = memo(({ text, speed = 20 }: { text: string, speed?: number }) => {
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!root.current || typeof IntersectionObserver === 'undefined') { setInView(true); return; }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={root} className="relative flex overflow-hidden border-y border-blue-300/15 bg-blue-500/[0.035] py-4">
      <span className="sr-only">{text}</span>
      <div aria-hidden="true" className="marquee-track flex w-max shrink-0 whitespace-nowrap"
        style={{ animationDuration: speed + 's', animationPlayState: paused || !inView ? 'paused' : 'running' }}>
        {Array.from({ length: 2 }, (_, group) => (
          <div key={group} className="flex shrink-0">
            {Array.from({ length: 10 }, (_, i) => <span key={i} className="mx-12 text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-blue-200">{text}</span>)}
          </div>
        ))}
      </div>
      <button type="button" aria-label={paused ? 'Resume banner animation' : 'Pause banner animation'} aria-pressed={paused}
        onClick={() => setPaused(value => !value)}
        className="marquee-control absolute right-2 top-1/2 -translate-y-1/2 rounded-md bg-zinc-950/95 p-2 text-zinc-400 hover:text-zinc-100">
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </div>
  );
});
