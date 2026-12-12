// Tracking for the standalone Home 2 page (home-2/index.html). Google and Minilytics tags are in its <head>.
// Loaded when the browser is idle so it never delays the page.
import { inject } from '@vercel/analytics';

const start = () => {
  inject();
  void import('./lib/mixpanel').then((m) => m.initAnalytics());
};

if ('requestIdleCallback' in window) window.requestIdleCallback(start, { timeout: 3000 });
else setTimeout(start, 1500);
