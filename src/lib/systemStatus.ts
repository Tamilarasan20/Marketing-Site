/**
 * Tells whether Loraloop's systems work (api/status.ts), once the footer comes near the screen. Says nothing when
 * there is no answer, so the footer never shows a guess. Returns a function that stops waiting.
 */
export function onSystemStatus(tell: (up: boolean) => void): () => void {
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((footer) => footer.isIntersecting)) return;
    observer.disconnect();
    fetch('/api/status')
      .then((answer) => answer.json())
      .then(({ up }) => { if (typeof up === 'boolean') tell(up); })
      .catch(() => {});
  }, { rootMargin: '400px' });
  observer.observe(document.querySelector('.site-foot')!);
  return () => observer.disconnect();
}
