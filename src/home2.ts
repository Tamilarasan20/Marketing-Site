import './lib/buyerJourney';
// Tracking and the floating pill for the standalone Home 2 page (home-2/index.html). Google and Minilytics tags
// are in its <head>.
// Loaded when the browser is idle so it never delays the page.
import { inject } from '@vercel/analytics';

const start = () => {
  inject();
  void import('./lib/mixpanel').then((m) => m.initAnalytics());
  void import('./lib/freshTab').then((m) => m.keepFresh(m.pageChanged()));
  void import('./lib/systemStatus').then((m) => m.onSystemStatus((up) => {
    const status = document.querySelector<HTMLElement>('.site-foot-status')!;
    if (!up) status.textContent = status.title;
    status.removeAttribute('title');
    status.dataset.up = String(up);
    status.hidden = false;
  }));
  void import('./lib/aiPill').then(({ mountAiPill, USE_APPS }) => {
    // The page's HTML has the texts, so they are in its language.
    const text = document.getElementById('pill-text')!;
    const copy = document.getElementById('pill-copy')!;
    const card = document.getElementById('give')!;
    mountAiPill({
      place: 'home',
      label: text.textContent!,
      close: text.title,
      question: document.getElementById('setup')!.textContent!,
      apps: USE_APPS,
      copy: { label: copy.textContent!, done: copy.title },
      // The box in the hero has the same line, so the pill waits until it is gone.
      hidden: () => card.getBoundingClientRect().bottom > 0,
    });
  });
};

if ('requestIdleCallback' in window) window.requestIdleCallback(start, { timeout: 3000 });
else setTimeout(start, 1500);
