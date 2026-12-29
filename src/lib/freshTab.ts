// A tab that was open while we published keeps the old version, and the files its links need are gone from the server.
// This reloads such a tab when the visitor comes back to it, or when a link in it cannot load its page.

const head = (url: string) => fetch(url, { method: 'HEAD', cache: 'no-store' });

/** For the React pages: every publish that changes them replaces the main script. */
export const scriptGone = (script: string) => async () => (await head(script)).status === 404;

/** For the home page, which is one HTML file: the server gives a changed file a new ETag. */
export function pageChanged() {
  const etag = () => head(location.pathname).then((r) => (r.ok ? r.headers.get('etag') : null));
  const first = etag().catch(() => null);
  return async () => {
    const [before, now] = await Promise.all([first, etag()]);
    return !!before && !!now && before !== now;
  };
}

export function keepFresh(isOld: () => Promise<boolean>) {
  let typed = false;

  const refresh = async () => {
    if (!(await isOld().catch(() => false))) return;
    try {
      // Never twice in 10 seconds, so a half-finished publish cannot cause a loop.
      if (Date.now() - Number(sessionStorage.getItem('fresh-tab')) < 10_000) return;
      sessionStorage.setItem('fresh-tab', String(Date.now()));
    } catch {
      return;
    }
    location.reload();
  };

  window.addEventListener('input', () => { typed = true; }, { capture: true, once: true });
  // Also fires when an ad blocker stops a file. The isOld check leaves those visitors alone.
  window.addEventListener('vite:preloadError', () => void refresh());
  document.addEventListener('visibilitychange', () => {
    // Not while someone fills in a form or listens to a video.
    const listening = [...document.querySelectorAll<HTMLVideoElement>('video[controls]')].some((v) => !v.paused);
    if (document.visibilityState === 'visible' && !typed && !listening) void refresh();
  });
}
