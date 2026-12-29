import './lib/buyerJourney';
// Tracking and the floating pill for the standalone Home 2 page (home-2/index.html). Google and Minilytics tags
// are in its <head>.
// Loaded when the browser is idle so it never delays the page.
import { inject } from '@vercel/analytics';

const start = () => {
  inject();
  void import('./lib/mixpanel').then((m) => m.initAnalytics());
  void import('./lib/freshTab').then((m) => m.keepFresh(m.pageChanged()));
  void import('./lib/aiPill').then(({ mountAiPill }) => {
    // The page's HTML has the texts, so they are in its language.
    const text = document.getElementById('pill-text')!;
    const card = document.getElementById('try')!;
    mountAiPill({
      place: 'home',
      label: text.textContent!,
      close: text.title,
      question: document.getElementById('setup')!.textContent!,
      apps: ['Claude', 'ChatGPT'],
      // Keep the pill out of the interactive preview.
      hidden: () => card.getBoundingClientRect().bottom > 0,
    });
  });
};

if ('requestIdleCallback' in window) window.requestIdleCallback(start, { timeout: 3000 });
else setTimeout(start, 1500);
