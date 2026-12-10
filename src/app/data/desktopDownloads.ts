/**
 * Desktop app downloads: the ONE place the download links live.
 *
 * Links point at the latest GitHub release of the desktop app repo. GitHub serves
 * `/releases/latest/download/<asset>` as a redirect to that asset in the newest release,
 * so the asset names below must stay the same from release to release (no version in the
 * name; set `artifactName` in electron-builder.yml to match).
 *
 * `available` is the master switch: while it is false every platform shows "Coming soon" and an
 * email-me form. Each asset also needs `ready: true` before its button links to a download, so a
 * platform can go live on its own. An asset without `ready` shows "Coming soon".
 * Checked 2026-12-10: release v0.1.200 in Tamilarasan20/loraloop-releases holds only the Apple
 * silicon Mac files (Loraloop-arm64.dmg / .zip).
 */

export const DESKTOP_RELEASES = {
  /** GitHub owner/name of the repo whose releases hold the installers. Must be public. */
  repo: "Tamilarasan20/loraloop-releases",
  /** Master switch. Also set `ready: true` on each asset that is in the latest release. */
  available: true,
  /** Shown while `available` is false. */
  comingSoonNote: "The desktop app is in private testing. Leave your email and we will tell you when it is ready.",
  /** Where the "email me" form sends its message (the support address on /contact). */
  notifyEmail: "loraloopai@gmail.com",
} as const;

export type DesktopOs = "mac" | "windows" | "linux";

export interface DesktopAsset {
  /** Button label, e.g. "Apple silicon". */
  label: string;
  /** Small note under the label, e.g. ".dmg · M1 and later". */
  note: string;
  /** File name in the GitHub release. */
  asset: string;
  /** True once this file is in the latest release. Missing means "Coming soon". */
  ready?: boolean;
}

/** Whether an asset's button should link to a download. */
export const isAssetReady = (asset: DesktopAsset) => DESKTOP_RELEASES.available && asset.ready === true;

export interface DesktopPlatform {
  os: DesktopOs;
  name: string;
  requirements: string;
  assets: DesktopAsset[];
}

export const DESKTOP_PLATFORMS: DesktopPlatform[] = [
  {
    os: "mac",
    name: "macOS",
    requirements:
      "macOS 12 Monterey or later. The first time you open it, go to System Settings, Privacy & Security, and click Open Anyway.",
    assets: [
      { label: "Apple silicon", note: ".dmg · M1 and later", asset: "Loraloop-arm64.dmg", ready: true },
      { label: "Intel", note: ".dmg · Intel Macs", asset: "Loraloop-x64.dmg" },
    ],
  },
  {
    os: "windows",
    name: "Windows",
    requirements: "Windows 10 or 11, 64-bit",
    assets: [{ label: "Installer", note: ".exe · 64-bit", asset: "Loraloop-Setup-x64.exe" }],
  },
  {
    os: "linux",
    name: "Linux",
    requirements: "64-bit, glibc 2.31 or later (Ubuntu 20.04, Debian 11, Fedora 36 and newer)",
    assets: [
      { label: "AppImage", note: "Runs on most distributions", asset: "Loraloop-x86_64.AppImage" },
      { label: ".deb", note: "Ubuntu and Debian", asset: "Loraloop-amd64.deb" },
    ],
  },
];

export const RELEASES_PAGE_URL = `https://github.com/${DESKTOP_RELEASES.repo}/releases/latest`;

export const downloadUrl = (asset: string) => `https://github.com/${DESKTOP_RELEASES.repo}/releases/latest/download/${asset}`;

/** Best guess at the visitor's OS, for the primary button. Null when unknown (or on phones). */
export function detectDesktopOs(): DesktopOs | null {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent;
  if (/Android|iPhone|iPad|iPod/i.test(ua)) return null;
  if (/Mac/i.test(ua)) return "mac";
  if (/Win/i.test(ua)) return "windows";
  if (/Linux|X11/i.test(ua)) return "linux";
  return null;
}
