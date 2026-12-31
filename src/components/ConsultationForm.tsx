import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, LoaderCircle } from 'lucide-react';

const fieldClass = 'enquiry-field block min-h-11 w-full min-w-0 rounded-xl border border-zinc-800 bg-zinc-950/60 px-4 py-3 text-base text-zinc-100 placeholder:text-zinc-400 transition-colors focus:border-blue-500/70 focus:outline-none focus:ring-1 focus:ring-blue-500/50 sm:text-sm';
const labelClass = 'flex min-w-0 flex-col gap-2 text-sm font-medium text-zinc-300';

export function ConsultationForm() {
  const { hash } = useLocation();
  const sectionRef = useRef<HTMLElement>(null);
  const submitting = useRef(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  // The contact route is lazy-loaded, so the hash target may mount after navigation.
  useEffect(() => {
    if (hash === '#enquiry' || hash === '#consultation') {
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
    <section ref={sectionRef} id="enquiry" aria-labelledby="enquiry-heading" className="scroll-mt-28 glass-card rounded-[2rem] border-zinc-800/50 p-6 sm:p-10 lg:p-12">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-5">
          <h2 id="enquiry-heading" className="font-serif italic text-4xl font-light tracking-tight text-zinc-100 sm:text-5xl">
            Project <span className="section-accent not-italic">Enquiry</span>
          </h2>
          <p className="text-lg font-light leading-relaxed text-zinc-400">
            Please describe your project, the problem you want to solve and any deadlines.
          </p>
          <p className="text-sm leading-relaxed text-zinc-400">
            I will review your requirements and respond by email.
          </p>
        </div>

        <form name="project-enquiry" method="POST" action="/__forms.html" onSubmit={handleSubmit} className="ph-no-capture min-w-0 space-y-5 [color-scheme:dark]" aria-busy={status === 'sending'}>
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
            <span>Service <span className="font-normal text-zinc-400">(optional)</span></span>
            <span className="relative block">
              <select name="service" className={fieldClass + ' appearance-none pr-10'} defaultValue="">
                <option value="">Select a service</option>
                <option>Backend &amp; APIs</option>
                <option>AI &amp; LLM Integration</option>
                <option>Full-Stack Applications</option>
                <option>Technical Collaboration</option>
                <option>Other</option>
              </select>
              <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            </span>
          </label>
          <label className={labelClass}>
            <span>Project requirements</span>
            <textarea name="message" className={fieldClass + ' min-h-32 resize-y'} rows={5} required maxLength={3000} placeholder="Project goals, requirements and timeline" />
          </label>
          <p className="text-xs leading-relaxed text-zinc-400">Your details will be used to respond to your enquiry. Please do not include passwords or confidential information.</p>
          <button type="submit" disabled={status === 'sending'} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl primary-action bg-linear-to-b from-blue-600 to-blue-700 px-5 py-2.5 text-sm font-medium text-white ring-1 ring-white/20 ring-inset transition-transform active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
            {status === 'sending' ? 'Sending...' : 'Send Enquiry'}
            {status === 'sending' ? <LoaderCircle aria-hidden="true" className="motion-safe:animate-spin" size={16} /> : <ArrowRight size={16} />}
          </button>
          <div role="status" aria-live="polite">
            {status === 'success' && <p className="flex items-center gap-2 text-sm text-emerald-400"><Check className="sent-check" size={18} aria-hidden="true" />Thank you. Your enquiry has been sent.</p>}
            {status === 'error' && <p className="text-sm text-red-400">Your enquiry could not be sent. Please try again or <a className="underline" href="mailto:aneeqmohd1233@gmail.com">email me directly</a>.</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
