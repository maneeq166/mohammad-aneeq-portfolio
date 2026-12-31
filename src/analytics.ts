/// <reference types="vite/client" />

// Start analytics only in the browser, when the deployment has opted in.
export function startAnalytics() {
  const token = import.meta.env.VITE_POSTHOG_PROJECT_TOKEN;
  const host = import.meta.env.VITE_POSTHOG_HOST;
  if (!token || !host) {
    if (import.meta.env.DEV) {
      console.warn('VITE_POSTHOG_PROJECT_TOKEN or VITE_POSTHOG_HOST is un-configured; analytics events will not be sent.');
    }
    return;
  }

  // Load separately from the main application bundle, without delaying rendering.
  const initialize = () => void import('posthog-js').then(({ default: posthog }) => {
    posthog.init(token, {
      api_host: host,
      defaults: '2026-08-30',
      capture_pageview: 'history_change',
      capture_pageleave: true,
      person_profiles: 'never',
      disable_session_recording: true,
      disable_surveys: true,
      capture_heatmaps: false,
      capture_exceptions: false,
      capture_dead_clicks: false,
      capture_performance: { web_vitals: true },
      respect_dnt: true,
      autocapture: { element_allowlist: ['a', 'button'] },
      mask_all_text: true,
      mask_all_element_attributes: true,
    });
  }).catch(() => {
    if (import.meta.env.DEV) console.warn('PostHog could not initialize.');
  });
  if ('requestIdleCallback' in window) window.requestIdleCallback(initialize, { timeout: 1500 });
  else setTimeout(initialize, 0);
}
