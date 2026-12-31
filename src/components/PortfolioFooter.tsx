import { Link } from 'react-router-dom';

export function PortfolioFooter() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-6 border-t border-blue-300/15 pt-9 pb-8 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-400">
      <p>© {new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', year: 'numeric' }).format(new Date())} Mohammad Aneeq</p>
      <div className="flex flex-wrap gap-6">
        <Link to="/media" className="hover:text-blue-200">Films &amp; Music</Link>
        <Link to="/resume" className="hover:text-blue-200">Resume</Link>
        <Link to="/contact#enquiry" className="text-blue-300 hover:text-blue-100">Project Enquiry</Link>
      </div>
    </div>
  );
}
