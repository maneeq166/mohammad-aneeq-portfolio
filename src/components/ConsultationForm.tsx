import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const fieldClass = 'w-full rounded-xl border border-zinc-800 bg-zinc-950/60 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-blue-500/70 focus:outline-none focus:ring-1 focus:ring-blue-500/50';
const labelClass = 'block space-y-2 text-sm font-medium text-zinc-300';

export function ConsultationForm() {
  const { hash } = useLocation();
  const sectionRef = useRef<HTMLElement>(null);
  const submitting = useRef(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  // The contact route is lazy-loaded, so the hash target may mount after navigation.
  useEffect(() => {
    if (hash === '#consultation') {
      sectionRef.current?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        block: 'start',
      });
    }
  }, [hash]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const body = new URLSearchParams();
    new FormData(form).forEach((value, name) => {
      if (typeof value === 'string') body.append(name, value);
    });

    submitting.current = true;
    setStatus('sending');
    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      if (!response.ok) throw new Error('Submission failed');
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      submitting.current = false;
    }
  }

  return (
    <section ref={sectionRef} id="consultation" aria-labelledby="consultation-heading" className="scroll-mt-28 glass-card rounded-[2rem] border-zinc-800/50 p-6 sm:p-10 lg:p-12">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-blue-400">20-minute free consultation</p>
          <h2 id="consultation-heading" className="font-serif italic text-4xl font-light tracking-tight text-zinc-100 sm:text-5xl">
            Have a project in mind?
          </h2>
          <p className="text-lg font-light leading-relaxed text-zinc-400">
            Let's discuss your requirements, technical challenges and potential solutions.
          </p>
          <p className="text-sm leading-relaxed text-zinc-400">
            Share a few details first. I'll review your enquiry and get back to you to arrange a free consultation.
          </p>
        </div>

        <form name="project-enquiry" method="POST" action="/__forms.html" onSubmit={handleSubmit} className="ph-no-capture space-y-5" aria-busy={status === 'sending'}>
          <input type="hidden" name="form-name" value="project-enquiry" />
          <p hidden><label>Leave this field empty: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
          <label className={labelClass}>
            <span>Name</span>
            <input className={fieldClass} name="name" autoComplete="name" required maxLength={120} placeholder="Your name" />
          </label>
          <label className={labelClass}>
            <span>Work email</span>
            <input className={fieldClass} name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" />
          </label>
          <label className={labelClass}>
            <span>Service <span className="font-normal text-zinc-500">(optional)</span></span>
            <select name="service" className={fieldClass} defaultValue="">
              <option value="">Select a service</option>
              <option>Backend &amp; APIs</option>
              <option>AI &amp; LLM Integration</option>
              <option>Full-Stack Applications</option>
              <option>Technical Collaboration</option>
              <option>Other</option>
            </select>
          </label>
          <label className={labelClass}>
            <span>Project requirements</span>
            <textarea name="message" className={fieldClass + ' min-h-32 resize-y'} rows={5} required maxLength={3000} placeholder="Tell me a little about your project..." />
          </label>
          <p className="text-xs leading-relaxed text-zinc-400">Your details will be used to respond to your enquiry. Please don't include passwords or confidential information.</p>
          <button type="submit" disabled={status === 'sending'} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-linear-to-b from-blue-500 to-blue-700 px-5 py-2.5 text-sm font-medium text-white ring-1 ring-white/20 ring-inset transition-transform active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60">
            {status === 'sending' ? 'Sending...' : 'Request Free Consultation'}
            <ArrowRight className="h-4 w-4" />
          </button>
          <div role="status" aria-live="polite">
            {status === 'success' && <p className="text-sm text-emerald-400">Thanks — your enquiry has been sent. I'll review your requirements and get back to you to arrange a consultation.</p>}
            {status === 'error' && <p className="text-sm text-red-400">Your enquiry couldn't be sent. Please try again or <a className="underline" href="mailto:aneeqmohd1233@gmail.com">email me directly</a>.</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
