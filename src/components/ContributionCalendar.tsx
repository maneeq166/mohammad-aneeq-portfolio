import { memo, useEffect, useRef, useState, type PointerEvent } from 'react';
import { ActivityCalendar, type Activity } from 'react-activity-calendar';
const CACHE_KEY = 'portfolio-github-contributions-v1';
const TTL = 24 * 60 * 60 * 1000;
const URL = 'https://github-contributions-api.jogruber.de/v4/maneeq166?y=last';
const theme = { dark: ['#192131', '#21477e', '#306bc3', '#559df5', '#9ddcff'] };
type Cache = { savedAt: number; data: Activity[] };
export function validActivities(data: unknown): data is Activity[] {
  return Array.isArray(data) && data.length > 0 && data.length <= 370 && data.every(day =>
    day && typeof day.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day.date) &&
    Number.isInteger(day.count) && day.count >= 0 && Number.isInteger(day.level) && day.level >= 0 && day.level <= 4
  );
}
function readCache(): Cache | null {
  try {
    const raw = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
    if (raw && Number.isFinite(raw.savedAt) && validActivities(raw.data)) return raw;
  } catch {}
  return null;
}
export default function ContributionCalendar({ isMobile }: { isMobile: boolean }) {
  const [cache, setCache] = useState<Cache | null>(readCache);
  const [status, setStatus] = useState<'loading'|'ready'|'error'>(() => {
    const existing = readCache();
    return existing && Date.now() - existing.savedAt < TTL ? 'ready' : 'loading';
  });
  useEffect(() => {
    const ctrl = new AbortController();
    let stopped = false, timeout: ReturnType<typeof setTimeout> | undefined;
    async function refresh() {
      const previous = readCache();
      if (previous && Date.now() - previous.savedAt < TTL) { setCache(previous); setStatus('ready'); return; }
      if (ctrl.signal.aborted) return;
      const request = new AbortController();
      const abort = () => request.abort();
      ctrl.signal.addEventListener('abort', abort, { once: true });
      timeout = setTimeout(abort, 8000);
      try {
        const response = await fetch(URL, { signal: request.signal });
        if (!response.ok) throw Error('Contribution data unavailable');
        const result = await response.json();
        if (!validActivities(result.contributions)) throw Error('Invalid contribution data');
        if (stopped) return;
        const fresh = { savedAt: Date.now(), data: result.contributions };
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(fresh)); } catch {}
        setCache(fresh); setStatus('ready');
      } catch { if (!stopped) setStatus('error'); }
      finally { clearTimeout(timeout); ctrl.signal.removeEventListener('abort', abort); }
    }
    void refresh();
    const interval = setInterval(refresh, TTL);
    return () => { stopped = true; ctrl.abort(); clearTimeout(timeout); clearInterval(interval); };
  }, []);
  if (!cache && status === 'error') return <p className="text-sm text-zinc-400">Contribution data temporarily unavailable. View my GitHub profile for recent activity.</p>;
  return <>
    {cache ? <CalendarExplorer data={cache.data} isMobile={isMobile} /> :
      <p className="text-sm text-zinc-400" role="status">Loading contribution data…</p>}
    {cache && status !== 'ready' && <p className="mt-3 text-xs text-zinc-400">Showing cached activity from {new Date(cache.savedAt).toLocaleDateString()}.</p>}
  </>;
}

type CalendarProps = { data: Activity[]; isMobile: boolean };

// Keep the grid stable as the highlighted day changes.
const Grid = memo(({ data, isMobile }: CalendarProps) => (
    <ActivityCalendar data={data} colorScheme="dark" theme={theme}
      blockSize={isMobile ? 16 : 14} blockMargin={isMobile ? 5 : 4} fontSize={isMobile ? 13 : 12}
      labels={{totalCount: '{{count}} contributions in the last year'}} className="github-activity-calendar w-full text-zinc-400" />
));

function CalendarExplorer({data, isMobile}: CalendarProps) {
  const root = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(data.length - 1);
  const [active, setActive] = useState(false);
  function selectDay(event: PointerEvent) {
    const date = (event.target as Element).getAttribute('data-date');
    if (!date) return;
    const next = data.findIndex(item => item.date === date);
    if (next !== -1) { setIndex(next); setActive(true); }
  }
  const current = Math.min(index, data.length - 1);
  const day = data[current];
  const date = new Date(day.date + 'T00:00:00').toLocaleDateString('en-GB', {dateStyle:'medium'});
  const label = date + ' · ' + day.count + (day.count === 1 ? ' contribution' : ' contributions');
  useEffect(() => {
    const el = root.current;
    if (!el || !active) return;
    const cell = el.querySelector('[data-date="' + day.date + '"]');
    cell?.setAttribute('data-selected', '');
    if (el === document.activeElement) cell?.scrollIntoView({block:'nearest', inline:'nearest', behavior:'instant'});
    return () => cell?.removeAttribute('data-selected');
  }, [day, active]);
  return <>
    <div ref={root} role="slider" tabIndex={0} aria-label="Contributions by date. Use arrow keys to browse days and weeks."
      aria-valuemin={0} aria-valuemax={data.length - 1} aria-valuenow={current} aria-valuetext={label}
      className="github-activity-scroll"
      onFocus={() => setActive(true)} onBlur={() => setActive(false)}
      onPointerMove={selectDay} onPointerDown={selectDay}
      onPointerLeave={event => { if (event.pointerType === 'mouse' && document.activeElement !== event.currentTarget) setActive(false); }}
      onKeyDown={event => {
        const steps: Record<string,number> = {ArrowLeft:-7, ArrowRight:7, ArrowDown:1, ArrowUp:-1, Home:-data.length, End:data.length};
        if (!(event.key in steps)) return;
        event.preventDefault();
        setIndex(Math.max(0, Math.min(data.length - 1, current + steps[event.key])));
      }}>
      <Grid data={data} isMobile={isMobile} />
    </div>
    <p className="mt-3 text-xs text-blue-200">{active ? label : 'Select a day to see contributions.'}</p>
  </>;
}
