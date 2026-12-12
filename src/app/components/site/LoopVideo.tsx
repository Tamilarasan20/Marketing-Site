import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronRight, Maximize2, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { formatTime, type VideoChapter } from "../../data/homeVideo";

/** Play with sound; if the browser blocks that (no user gesture yet), keep playing muted. */
function playOrMute(v: HTMLVideoElement) {
  v.play().catch(() => {
    v.muted = true;
    v.play().catch(() => {});
  });
}

const BTN =
  "flex size-8 items-center justify-center rounded-full border border-[var(--lx-line)] bg-white/90 text-[var(--lx-slate)] shadow-sm transition-colors hover:text-[var(--lx-ink)]";

/**
 * Short looping product video rendered with Remotion (video/ in the repo root, output in
 * public/video/). Muted, inline, looping, with a poster. Nothing downloads until the box is
 * near the viewport; it pauses when scrolled away. With reduced motion only the poster shows.
 * The box reserves 16:9 up front, so loading never shifts layout.
 * `audio` adds a sound toggle (videos start muted, as browsers require for autoplay).
 * The expand button opens a modal: the video with the browser's own controls (timeline,
 * sound, true full screen) and, when `details` is given, a side panel with a title, tags,
 * a description, clickable chapters and a call to action. Esc, the X or a click on the
 * backdrop closes it. With `deepLink`, a `?t=<seconds>` URL (the key-moment links in the
 * VideoObject schema) opens the modal at that second.
 */
export interface VideoDetails {
  title: string;
  tags?: string[];
  description: string;
  chapters?: VideoChapter[];
  cta?: { label: string; href: string };
}

export function LoopVideo({
  name,
  label,
  className,
  audio = false,
  details,
  deepLink = false,
  simple = false,
  width = 1280,
  height = 720,
}: {
  name: string;
  label: string;
  className?: string;
  audio?: boolean;
  details?: VideoDetails;
  deepLink?: boolean;
  /** A silent loop inside a card: mp4 only, pause button only, no full screen. */
  simple?: boolean;
  width?: number;
  height?: number;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const bigRef = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  // A card's poster waits until the card is near: a page can hold many of them.
  const [near, setNear] = useState(!simple);
  const [still, setStill] = useState(false);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [now, setNow] = useState(0);
  const userPaused = useRef(false);
  const expandedRef = useRef(false);
  const startAt = useRef<number | null>(null);
  expandedRef.current = expanded;

  // Key-moment links: /?t=24 opens the modal at 0:24.
  useEffect(() => {
    if (!deepLink) return;
    const t = Number(new URLSearchParams(window.location.search).get("t"));
    if (Number.isFinite(t) && t > 0) open(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deepLink]);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return;
    }
    if (typeof IntersectionObserver === "undefined") {
      setLoad(true);
      setNear(true);
      return;
    }
    const nearIo = new IntersectionObserver(([e]) => e?.isIntersecting && setNear(true), { rootMargin: "900px 0px" });
    nearIo.observe(v);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e) return;
        if (e.isIntersecting) {
          setLoad(true);
          if (!userPaused.current && !expandedRef.current && v.readyState > 0) v.play().catch(() => {});
        } else if (!v.paused) {
          v.pause();
        }
      },
      // A card starts once it is in view, so its first (finished) frame is what people see first.
      simple ? { threshold: 0.35 } : { rootMargin: "200px 0px" },
    );
    io.observe(v);
    return () => {
      io.disconnect();
      nearIo.disconnect();
    };
  }, []);

  // Sources are added only once `load` flips, so the element needs an explicit load + play.
  useEffect(() => {
    const v = ref.current;
    if (!load || !v) return;
    v.load();
    v.play().catch(() => setPaused(true));
  }, [load]);

  // Overlay open: start where the inline video was, with sound; lock page scroll; Esc closes.
  useEffect(() => {
    if (!expanded) return;
    const big = bigRef.current;
    const small = ref.current;
    if (big) {
      big.currentTime = startAt.current ?? small?.currentTime ?? 0;
      startAt.current = null;
      big.muted = false;
      playOrMute(big);
      big.focus({ preventScroll: true });
    }
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Esc inside the video's own full screen only leaves full screen; a second Esc closes.
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !document.fullscreenElement && close();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expanded]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    }
  };

  const seek = (t: number) => {
    const big = bigRef.current;
    if (!big) return;
    big.currentTime = t;
    playOrMute(big);
  };

  function open(at?: number) {
    startAt.current = at ?? null;
    expandedRef.current = true;
    ref.current?.pause();
    setExpanded(true);
  };

  function close() {
    const big = bigRef.current;
    const small = ref.current;
    if (big && small) small.currentTime = big.currentTime;
    big?.pause();
    expandedRef.current = false;
    setExpanded(false);
    if (small && !userPaused.current) small.play().catch(() => {});
  }

  const poster = `/video/${name}.jpg`;
  return (
    <div className={`lx-video group/video ${className ?? ""}`}>
      {still ? (
        <img src={poster} alt={label} loading="lazy" decoding="async" width={width} height={height} />
      ) : (
        <>
          <video
            ref={ref}
            muted
            loop
            playsInline
            preload="none"
            poster={near ? poster : undefined}
            aria-label={label}
            width={width}
            height={height}
            onPlay={(e) => {
              // Only the modal plays while it is open; anything that restarts this one is undone.
              if (expandedRef.current) e.currentTarget.pause();
              else setPaused(false);
            }}
            onPause={() => setPaused(true)}
            onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
            onDoubleClick={simple ? undefined : () => open()}
            title={simple ? undefined : "Double-click to watch with sound"}
          >
            {load && !simple && <source src={`/video/${name}.webm`} type="video/webm" />}
            {load && <source src={`/video/${name}.mp4`} type="video/mp4" />}
          </video>
          <div className={`absolute bottom-3 right-3 flex items-center gap-2 ${simple && !paused ? "transition-opacity [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/video:opacity-100 focus-within:!opacity-100" : ""}`}>
            {audio && (
              <button type="button" onClick={toggleSound} aria-label={muted ? "Turn sound on" : "Mute sound"} aria-pressed={!muted} className={BTN}>
                {muted ? <VolumeX className="size-3.5" aria-hidden="true" /> : <Volume2 className="size-3.5" aria-hidden="true" />}
              </button>
            )}
            <button type="button" onClick={toggle} aria-label={paused ? "Play video" : "Pause video"} className={BTN}>
              {paused ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
            </button>
            {!simple && (
              <button type="button" onClick={() => open()} aria-label="Watch full screen" className={BTN}>
                <Maximize2 className="size-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </>
      )}
      {expanded &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={details?.title ?? label}
            // `lx` brings the site's colour variables into the portal; its page background is overridden here.
            className="lx fixed inset-0 z-[1000] flex items-center justify-center p-3 backdrop-blur-[2px] md:p-8"
            style={{ backgroundColor: "rgba(17,17,16,0.55)", backgroundImage: "none", overflow: "auto" }}
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <div className="relative flex w-full max-w-[1320px] flex-col overflow-hidden rounded-[20px] bg-white shadow-[0_40px_120px_-30px_rgba(17,17,16,0.5)] lg:flex-row">
              <div className="flex items-center lg:w-[74%]">
                <video
                  ref={bigRef}
                  controls
                  loop
                  playsInline
                  poster={poster}
                  aria-label={label}
                  className="block aspect-video w-full object-cover"
                  // Inline so the site-wide `.lx :focus-visible` ring doesn't outline the focused player
                  style={{ outline: "none" }}
                  onTimeUpdate={(e) => setNow(e.currentTarget.currentTime)}
                >
                  <source src={`/video/${name}.webm`} type="video/webm" />
                  <source src={`/video/${name}.mp4`} type="video/mp4" />
                </video>
              </div>
              {details ? (
                // On wide screens the panel matches the video's height and scrolls inside it.
                <div className="relative lg:w-[26%]">
                  <div className="flex flex-col lg:absolute lg:inset-0">
                    <div className="flex flex-col gap-4 p-5 pr-12 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:p-6 lg:pr-6">
                      <h2 className="pr-8 text-[20px] font-semibold leading-tight tracking-[-0.01em] text-[var(--lx-ink)] lg:text-[22px]">{details.title}</h2>
                      {details.tags?.length ? (
                        <ul className="flex flex-wrap gap-1.5">
                          {details.tags.map((t) => (
                            <li key={t} className="rounded-md bg-[var(--lx-mist)] px-2 py-1 text-[12.5px] text-[var(--lx-slate)]">{t}</li>
                          ))}
                        </ul>
                      ) : null}
                      <p className="text-[14.5px] leading-relaxed text-[var(--lx-slate)]">{details.description}</p>
                      {details.chapters?.length ? (
                        // Folded by default to keep the panel light; the full list is also in the
                        // prerendered HTML, the VideoObject key moments and llms.txt for crawlers.
                        <details className="group">
                          <summary className="flex cursor-pointer list-none items-center gap-1.5 text-[12.5px] font-medium uppercase tracking-[0.06em] text-[var(--lx-mute)] hover:text-[var(--lx-slate)] [&::-webkit-details-marker]:hidden">
                            <ChevronRight className="size-3.5 transition-transform group-open:rotate-90" aria-hidden="true" />
                            Chapters ({details.chapters.length})
                          </summary>
                          <ol className="mt-1.5 flex flex-col">
                            {details.chapters.map((c, i) => {
                              const end = details.chapters![i + 1]?.start ?? Infinity;
                              const active = now >= c.start && now < end;
                              return (
                                <li key={c.start}>
                                  <button
                                    type="button"
                                    onClick={() => seek(c.start)}
                                    aria-current={active ? "true" : undefined}
                                    className={`flex w-full items-baseline gap-2.5 rounded-lg px-2 py-1.5 text-left text-[13.5px] transition-colors hover:bg-[var(--lx-mist)] ${active ? "bg-[var(--lx-mist)] text-[var(--lx-ink)]" : "text-[var(--lx-slate)]"}`}
                                  >
                                    <span className="w-8 shrink-0 tabular-nums text-[var(--lx-mute)]">{formatTime(c.start)}</span>
                                    <span>{c.title}</span>
                                  </button>
                                </li>
                              );
                            })}
                          </ol>
                        </details>
                      ) : null}
                    </div>
                    {details.cta && (
                      <div className="px-5 pb-5 lg:px-6 lg:pb-6 lg:pt-2">
                        <a
                          href={details.cta.href}
                          className="flex h-11 items-center justify-center rounded-xl bg-[var(--lx-ink)] text-[14.5px] font-medium text-white transition-opacity hover:opacity-90"
                        >
                          {details.cta.label}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ) : null}
              <button
                type="button"
                onClick={close}
                aria-label="Close video"
                className={`absolute right-3 top-3 flex size-9 items-center justify-center rounded-full transition-colors ${details ? "bg-white/90 text-[var(--lx-slate)] hover:text-[var(--lx-ink)] lg:bg-transparent" : "bg-white/15 text-white hover:bg-white/25"}`}
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
