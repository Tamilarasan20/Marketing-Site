import { useEffect, useState } from "react";
import { Apple, Download as DownloadIcon, Monitor, Server, Terminal } from "lucide-react";
import { Button, Container, Heading, Kicker, Section, SIGNUP_URL, Tile } from "../components/site/ui";
import { FaqSection } from "../components/site/sections";
import { cn } from "../components/ui/utils";
import {
  DESKTOP_PLATFORMS,
  DESKTOP_RELEASES,
  detectDesktopOs,
  downloadUrl,
  isAssetReady,
  RELEASES_PAGE_URL,
  type DesktopOs,
  type DesktopPlatform,
} from "../data/desktopDownloads";
import { DOWNLOAD_ANSWER, DOWNLOAD_FAQ, DOWNLOAD_H1, DOWNLOAD_LEAD, DOWNLOAD_TITLE, HOSTING_PATH } from "../data/hosting";

const OS_ICON: Record<DesktopOs, typeof Apple> = { mac: Apple, windows: Monitor, linux: Terminal };

/** Email-me form for while the app is not released. Same pill as StartForm; opens an email to support. */
function NotifyForm({ location, os }: { location: string; os: DesktopOs | null }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  const osName = DESKTOP_PLATFORMS.find((p) => p.os === os)?.name ?? "my computer";
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (!valid) return setError("Enter your email, like you@yourbrand.com");
        const subject = encodeURIComponent("Desktop app waitlist");
        const body = encodeURIComponent(`Please email me at ${email.trim()} when the Loraloop desktop app for ${osName} is ready.`);
        window.location.href = `mailto:${DESKTOP_RELEASES.notifyEmail}?subject=${subject}&body=${body}`;
        setSent(true);
      }}
      className="flex w-full max-w-[480px] flex-col gap-2"
    >
      <div className="flex items-center gap-1.5 rounded-full border border-[var(--lx-line)] bg-white p-1.5 pl-5 shadow-[0_6px_24px_-12px_rgba(17,17,16,0.18)] transition-colors focus-within:border-[var(--lx-blue)]">
        <label htmlFor={`notify-${location}`} className="sr-only">Your email</label>
        <input
          id={`notify-${location}`}
          type="email"
          autoComplete="email"
          placeholder="you@yourbrand.com"
          value={email}
          aria-invalid={!!error}
          aria-describedby={`notify-${location}-msg`}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError(null);
          }}
          className="min-w-0 flex-1 bg-transparent text-[15px] text-[var(--lx-ink)] outline-none placeholder:text-[var(--lx-mute)]"
        />
        <button
          type="submit"
          data-ml-goal="desktop_waitlist"
          data-ml-goal-location={location}
          className="h-10 shrink-0 rounded-full bg-[var(--lx-blue)] px-5 text-[14.5px] font-medium text-white transition-colors hover:bg-[var(--lx-blue-ink)]"
        >
          Email me
        </button>
      </div>
      <p id={`notify-${location}-msg`} role="alert" className={cn("text-[13px]", error ? "text-[#d92d20]" : "text-[var(--lx-mute)]")}>
        {error ?? (sent ? "Your email app should open with the message ready. Press send and you're on the list." : "We'll only email you about the desktop app.")}
      </p>
    </form>
  );
}

function PlatformCard({ platform, current }: { platform: DesktopPlatform; current: boolean }) {
  const Icon = OS_ICON[platform.os];
  return (
    <Tile className={cn("flex h-full flex-col p-6", current && "ring-2 ring-[var(--lx-blue)]")}>
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-[12px] bg-white" aria-hidden="true">
            <Icon className="size-5" strokeWidth={1.7} />
          </span>
          <h3 className="text-[19px] font-medium">{platform.name}</h3>
        </span>
        {current && <span className="lx-mono text-[11px] uppercase tracking-[0.06em] text-[var(--lx-blue)]">Your computer</span>}
      </div>
      <p className="mt-3 text-[14px] leading-[1.55] text-[var(--lx-slate)]">{platform.requirements}</p>
      <ul className="mt-5 flex flex-1 flex-col justify-end gap-2">
        {platform.assets.map((a) => (
          <li key={a.asset}>
            {isAssetReady(a) ? (
              <a
                href={downloadUrl(a.asset)}
                data-ml-goal="desktop_download"
                data-ml-goal-os={platform.os}
                className="flex items-center justify-between gap-3 rounded-[14px] bg-white px-4 py-3 transition-colors hover:bg-[#f6f6f4]"
              >
                <span>
                  <span className="block text-[15px] font-medium">{a.label}</span>
                  <span className="block text-[13px] text-[var(--lx-slate)]">{a.note}</span>
                </span>
                <DownloadIcon className="size-4 shrink-0 text-[var(--lx-blue)]" aria-hidden="true" />
              </a>
            ) : (
              <div className="flex items-center justify-between gap-3 rounded-[14px] bg-white/60 px-4 py-3" aria-disabled="true">
                <span>
                  <span className="block text-[15px] font-medium text-[var(--lx-slate)]">{a.label}</span>
                  <span className="block text-[13px] text-[var(--lx-mute)]">{a.note}</span>
                </span>
                <span className="lx-mono text-[11px] uppercase tracking-[0.06em] text-[var(--lx-mute)]">Coming soon</span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </Tile>
  );
}

export default function Download() {
  // Detect after mount so the prerendered HTML and the first client render match.
  const [os, setOs] = useState<DesktopOs | null>(null);
  useEffect(() => {
    document.title = `${DOWNLOAD_TITLE} | Loraloop`;
    setOs(detectDesktopOs());
  }, []);

  const current = DESKTOP_PLATFORMS.find((p) => p.os === os) ?? null;
  const primary = current?.assets.find(isAssetReady) ?? null;
  // Download buttons when the visitor's OS has a ready file, or a picker when the OS is unknown.
  const showDownloads = DESKTOP_RELEASES.available && (current === null || primary !== null);
  const comingSoonNote =
    DESKTOP_RELEASES.available && current
      ? `The ${current.name} app is on its way. Leave your email and we will tell you when it is ready.`
      : DESKTOP_RELEASES.comingSoonNote;

  return (
    <div className="lx lx-green">
      {/* Hero */}
      <section aria-labelledby="download-hero" className="relative overflow-hidden pt-16">
        <Container>
          <div className="flex flex-col items-center pb-16 pt-20 text-center md:pt-28">
            <Kicker>Desktop app</Kicker>
            <h1 id="download-hero" className="lx-display mt-6 max-w-[820px]">{DOWNLOAD_H1}</h1>
            <p className="lx-lead mt-6 max-w-[620px]">{DOWNLOAD_LEAD}</p>
            {showDownloads ? (
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                {current && primary ? (
                  <Button href={downloadUrl(primary.asset)} data-ml-goal="desktop_download" data-ml-goal-os={current.os} data-ml-goal-location="download_hero">
                    <DownloadIcon className="size-4" aria-hidden="true" />
                    Download for {current.name}
                    {current.assets.length > 1 ? ` (${primary.label})` : ""}
                  </Button>
                ) : (
                  <Button href="#platforms">Choose your computer</Button>
                )}
                <Button href={SIGNUP_URL} variant="secondary" data-ml-goal="signup_click" data-ml-goal-location="download_hero">
                  Use it in the browser
                </Button>
              </div>
            ) : (
              <div className="mt-9 flex w-full flex-col items-center gap-4">
                <p className="inline-flex items-center gap-2 rounded-full bg-[var(--lx-blue-wash)] px-3 py-1 text-[13px] font-medium text-[var(--lx-blue-ink)]">
                  Coming soon{current ? ` for ${current.name}` : ""}
                </p>
                <p className="max-w-[520px] text-[15px] text-[var(--lx-slate)]">{comingSoonNote}</p>
                <NotifyForm location="download_hero" os={os} />
                <Button href={SIGNUP_URL} variant="ghost" arrow data-ml-goal="signup_click" data-ml-goal-location="download_hero">
                  Use Loraloop in your browser today
                </Button>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Picker: every OS, current one first-class */}
      <Section id="platforms" aria-labelledby="download-platforms">
        <Kicker>Every computer</Kicker>
        <Heading id="download-platforms" className="mt-4 max-w-[760px]" lead="macOS, Windows and Linux." rest="Pick the file for your computer." />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {DESKTOP_PLATFORMS.map((p) => (
            <li key={p.os}>
              <PlatformCard platform={p} current={p.os === os} />
            </li>
          ))}
        </ul>
        {DESKTOP_RELEASES.available && (
          <p className="mt-6 text-[14px] text-[var(--lx-slate)]">
            Looking for an older version or release notes?{" "}
            <a href={RELEASES_PAGE_URL} className="text-[var(--lx-blue)] underline underline-offset-4">See all releases</a>.
          </p>
        )}
      </Section>

      {/* Answer block for AI search */}
      <Section tone="mist" aria-labelledby="download-answer">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Kicker>The short answer</Kicker>
            <h2 id="download-answer" className="lx-h2 mt-4">What does the desktop app do?</h2>
          </div>
          <blockquote className="rounded-[20px] bg-[var(--lx-mist)] p-6 text-[19px] leading-[1.65] md:p-8">{DOWNLOAD_ANSWER}</blockquote>
        </div>
      </Section>

      {/* Two ways to run it */}
      <Section aria-labelledby="download-ways">
        <Kicker>Two ways to run it</Kicker>
        <Heading id="download-ways" className="mt-4 max-w-[760px]" lead="On your computer, or on a server we run." rest="Same team, same approvals." />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <Tile className="flex h-full flex-col p-6 md:p-8">
            <Monitor className="size-6 text-[var(--lx-blue)]" strokeWidth={1.7} aria-hidden="true" />
            <h3 className="mt-4 text-[20px] font-medium">On your computer</h3>
            <p className="mt-2 flex-1 text-[15px] leading-[1.6] text-[var(--lx-slate)]">
              Install the desktop app and the team works on your machine. It works while your computer is on and awake.
            </p>
          </Tile>
          <Tile className="flex h-full flex-col p-6 md:p-8">
            <Server className="size-6 text-[var(--lx-blue)]" strokeWidth={1.7} aria-hidden="true" />
            <h3 className="mt-4 text-[20px] font-medium">Hosted by Loraloop</h3>
            <p className="mt-2 flex-1 text-[15px] leading-[1.6] text-[var(--lx-slate)]">
              We run a private server for your workspace. It keeps working when your laptop is closed, and we keep it up to date.
            </p>
            <div className="mt-6">
              <Button to={HOSTING_PATH} variant="secondary" arrow>How hosting works</Button>
            </div>
          </Tile>
        </div>
      </Section>

      <FaqSection items={DOWNLOAD_FAQ} id="download-faq" />
    </div>
  );
}
