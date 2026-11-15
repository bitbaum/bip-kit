import type { JSX } from "react";
import type { ShareLinkId } from "../share.js";

/** Every glyph a share tile can show: the services, plus the row's own actions. */
export type ShareIconId = ShareLinkId | "share" | "copy" | "copied" | "repost";

/**
 * One line-drawn glyph per tile, 24 × 24, in `currentColor` — so a tile takes
 * the host's ink and its dark theme with no brand colour of its own. Drawn
 * here as plain shapes rather than shipped as the services' logo files: the
 * package stays dependency-free and every tile has the same weight.
 */
const PATHS: Record<ShareIconId, JSX.Element> = {
  // X: the thin stroke and the thick one.
  x: (
    <>
      <path d="M4 4h4.2L20 20h-4.2z" />
      <path d="M19.5 4 4.5 20" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10.5V17M8 7.5v.01M12 17v-6.5M12 13.5c0-1.7 1.1-3 2.5-3s2.5 1 2.5 3V17" />
    </>
  ),
  // Bluesky: the butterfly, two wings either side of the body.
  bluesky: (
    <>
      <path d="M12 11C10.4 7.9 6.6 4 4.2 4 3 4 3 5.2 3 6.6c0 1.3.6 4.4 3 4.9-2.6.6-3 2.5-1.6 4 2.8 3 4.8-.2 5.8-2.2L12 11z" />
      <path d="M12 11c1.6-3.1 5.4-7 7.8-7 1.2 0 1.2 1.2 1.2 2.6 0 1.3-.6 4.4-3 4.9 2.6.6 3 2.5 1.6 4-2.8 3-4.8-.2-5.8-2.2L12 11z" />
    </>
  ),
  // Hacker News: the Y in its square.
  hackernews: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 7.5l4 5.5 4-5.5M12 13v4.5" />
    </>
  ),
  // WhatsApp: a round speech bubble with its tail at the lower left.
  whatsapp: (
    <>
      <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4l-4.5 1.1z" />
      <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .9c-1.3-.6-2.2-1.5-2.8-2.8l.9-1-1-2L9 8.5z" />
    </>
  ),
  // Telegram: the paper plane.
  telegram: (
    <>
      <path d="M21 4 3 11l6 2.2L19 7l-7.6 7.8L18 20l3-16z" />
      <path d="M9 13.2V19l2.4-4.2" />
    </>
  ),
  email: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 6.5 12 13l8.5-6.5" />
    </>
  ),
  // The device's own share sheet: a box with an arrow leaving it.
  share: (
    <>
      <path d="M8 9H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-2" />
      <path d="M12 15V3M8 7l4-4 4 4" />
    </>
  ),
  copy: (
    <>
      <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1" />
      <path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />
    </>
  ),
  copied: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  // The cross-post: post it again, here.
  repost: (
    <>
      <path d="M17 3l3.5 3.5L17 10" />
      <path d="M3.5 12v-1.5a4 4 0 0 1 4-4h13" />
      <path d="M7 21l-3.5-3.5L7 14" />
      <path d="M20.5 12v1.5a4 4 0 0 1-4 4h-13" />
    </>
  ),
};

/** The glyph for one tile. Decorative: the tile's label carries the meaning. */
export function ShareIcon({ id }: { id: ShareIconId }): JSX.Element {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
    >
      {PATHS[id]}
    </svg>
  );
}
