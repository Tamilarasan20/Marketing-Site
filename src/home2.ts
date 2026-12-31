import './lib/buyerJourney';
import './lib/partnerLink';
import { startHomeFilm, startWorkday } from './lib/homeFilm';
import { startLanguages, startMoments } from './lib/homeMoments';
import { heroChat } from './lib/heroChat';
import { startHeroTasks } from './lib/heroTasks';
import { startLiveDemo } from './lib/liveDemo';
// Tracking and the floating pill for the standalone Home 2 page (home-2/index.html). Google and Minilytics tags
// are in its <head>.
// Loaded when the browser is idle so it never delays the page.
import { inject } from '@vercel/analytics';

const story = document.querySelector<HTMLElement>('.story')!;
const demo = document.getElementById('live-demo')!;
startLiveDemo(demo, startHomeFilm(story).demoProgress);
const work = document.getElementById('how')!, ways = document.getElementById('ways')!;
startWorkday(work);
startWorkday(ways);
startMoments(ways);
startLanguages(document.getElementById('languages')!);
startHeroTasks(document.getElementById('task')!, () => heroChat(demo, () => demo.getBoundingClientRect().top > innerHeight * 0.55));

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
      // The box in the hero has the same line, and these scenes fill the screen with controls at the bottom.
      hidden: () => card.getBoundingClientRect().bottom > 0 || [story, work, ways].some((scene) => {
        const { top, bottom } = scene.getBoundingClientRect();
        return top < innerHeight && bottom > innerHeight / 2;
      }),
    });
  });
};

if ('requestIdleCallback' in window) window.requestIdleCallback(start, { timeout: 3000 });
else setTimeout(start, 1500);
