import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import type { Project } from '../constants';

let origin: { id: string; rect: DOMRect; time: number } | undefined;

export function enterProject(id: string, image: HTMLElement) {
  const start = origin;
  origin = undefined;
  if (start?.id !== id || performance.now() - start.time > 2000 ||
      matchMedia('(prefers-reduced-motion: reduce)').matches || !image.animate) return;
  const rect = image.getBoundingClientRect();
  const scale = start.rect.width / rect.width;
  const x = start.rect.x - rect.x;
  const y = start.rect.y - rect.y + (start.rect.height - rect.height * scale) / 2;
  image.animate([
    { transform: `translate(${x}px, ${y}px) scale(${scale})` },
    { transform: 'none' },
  ], { duration: 450, easing: 'cubic-bezier(.2,.75,.2,1)' });
}

type Props = { project: Project; id: string; className: string; remember: () => void; children: ReactNode };

export function ProjectLink({ project, id, className, remember, children }: Props) {
  const [preview, setPreview] = useState<{left: number; top: number} | null>(null);
  useEffect(() => {
    if (!preview) return;
    const hide = () => setPreview(null);
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') hide(); };
    window.addEventListener('scroll', hide, { passive: true });
    window.addEventListener('resize', hide);
    window.addEventListener('keydown', escape);
    return () => {
      window.removeEventListener('scroll', hide);
      window.removeEventListener('resize', hide);
      window.removeEventListener('keydown', escape);
    };
  }, [preview]);

  function show(link: HTMLElement) {
    if (!matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)').matches) return;
    const rect = link.getBoundingClientRect();
    const list = link.closest('#projects ul')?.getBoundingClientRect();
    const bounds = list && (list.top >= 300 || list.bottom + 196 <= innerHeight) ? list : rect;
    const top = bounds.top >= 300 ? bounds.top - 196 : bounds.bottom + 16;
    if (top + 180 > innerHeight) return;
    setPreview({ top, left: Math.max(16, Math.min(innerWidth - 336, rect.right - 320)) });
  }

  return <>
    <Link id={id} to={'/projects/' + project.id} state={{fromProjects: true}}
      className={'project-link ' + className}
      onPointerEnter={event => { if (event.pointerType === 'mouse') show(event.currentTarget); }}
      onFocus={event => { if (event.currentTarget.matches(':focus-visible')) show(event.currentTarget); }}
      onPointerLeave={() => setPreview(null)} onBlur={() => setPreview(null)}
      onClick={event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        setPreview(null);
        const thumb = event.currentTarget.querySelector('img');
        if (thumb) origin = { id: project.id, rect: thumb.getBoundingClientRect(), time: performance.now() };
        remember();
      }}>
      {children}
    </Link>
    {preview && createPortal(
      <img src={project.image} alt="" width="320" height="180" style={preview}
        className="project-preview pointer-events-none fixed z-50 rounded-xl border border-blue-300/30 bg-zinc-950 object-cover shadow-2xl" />, document.body)}
  </>;
}
