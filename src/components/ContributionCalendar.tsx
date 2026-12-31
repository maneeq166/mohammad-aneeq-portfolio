import { useEffect, useState } from 'react';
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
    <ActivityCalendar data={cache?.data || []} loading={!cache} colorScheme="dark" theme={theme}
      blockSize={isMobile ? 16 : 14} blockMargin={isMobile ? 5 : 4} fontSize={isMobile ? 13 : 12}
      labels={{totalCount: '{{count}} contributions in the last year'}} className="github-activity-calendar w-full text-zinc-400" />
    {cache && status !== 'ready' && <p className="mt-3 text-xs text-zinc-400">Showing cached activity from {new Date(cache.savedAt).toLocaleDateString()}.</p>}
  </>;
}
