import { memo, useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { TechMark } from './TechMark';

const banners = {
  tech: ['Python', 'FastAPI', 'React', '.NET', 'LangChain', 'Docker', 'PostgreSQL'],
  services: ['Backend Engineering', 'Applied AI', 'API Development', 'Full-Stack Development', 'Automation'],
};

export const Marquee = memo(({ variant }: { variant: keyof typeof banners }) => {
  const track = useRef<HTMLDivElement>(null);
  const [focusPause, setFocusPause] = useState(false);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const items = banners[variant];
  useEffect(() => {
    if (!track.current || typeof IntersectionObserver === 'undefined') { setInView(true); return; }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(track.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!inView || paused) return;
    const animation = track.current?.getAnimations()[0];
    if (!animation?.updatePlaybackRate) return;
    let previous = window.scrollY;
    let timer: number;
    const reset = () => animation.updatePlaybackRate(1);
    function accelerate() {
      const delta = Math.abs(window.scrollY - previous);
      previous = window.scrollY;
      animation.updatePlaybackRate(1 + Math.min(delta / 150, 0.45));
      clearTimeout(timer);
      timer = window.setTimeout(reset, 150);
    }
    window.addEventListener('scroll', accelerate, { passive: true });
    return () => {
      window.removeEventListener('scroll', accelerate);
      clearTimeout(timer);
      reset();
    };
  }, [inView, paused]);
  return (
    <div className="banner relative flex overflow-hidden border-y border-blue-300/15 bg-blue-500/[0.035] py-4">
      <span className="sr-only">{items.join(', ')}</span>
      <div className="banner-window">
        <div aria-hidden="true" ref={track} className="marquee-track flex w-max whitespace-nowrap"
          style={{ animationDuration: variant === 'tech' ? '52s' : '58s',
            animationDirection: variant === 'tech' ? 'normal' : 'reverse',
            animationPlayState: paused || focusPause || !inView ? 'paused' : 'running' }}>
          {[0,1,2,3].map(group => (
            <div key={group} className="banner-set flex shrink-0">
              {items.map(item => <span key={item} className="banner-item">
                {variant === 'tech' && <TechMark name={item} />}{item}
              </span>)}
            </div>
          ))}
        </div>
      </div>
      <button type="button" aria-label={paused ? 'Resume banner animation' : 'Pause banner animation'} aria-pressed={paused}
        onFocus={event => setFocusPause(event.currentTarget.matches(':focus-visible'))}
        onBlur={() => setFocusPause(false)}
        onClick={() => { setFocusPause(false); setPaused(value => !value); }}
        className="marquee-control absolute right-2 top-1/2 -translate-y-1/2 rounded-md bg-zinc-950/95 p-2 text-zinc-400 hover:text-zinc-100">
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </div>
  );
});
