# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start local dev server at http://localhost:3000
npm run build    # Production build (also validates TypeScript)
npm run lint     # ESLint check
npx tsc --noEmit # Type-check without building
```

No test suite is configured yet.

## Environment

Requires `.env.local` with:
```
YOUTUBE_API_KEY=...   # YouTube Data API v3 key from Google Cloud Console
```

Copy `.env.local.example` as a starting point.

## Architecture

Shadowly is a **Next.js 14 App Router** application that lets users practice English shadowing using YouTube videos, similar to YouGlish.

### Data flow

1. User searches a word → `useSearch` calls `/api/search` (server-side YouTube Data API proxy)
2. A video is selected → `useSearch` calls `/api/transcript/[videoId]` (server-side transcript fetch via `youtube-transcript` npm package)
3. `findWordOccurrences` (in `lib/transcript-utils.ts`) scans the transcript entries and returns every timestamp where the word appears, plus surrounding context for display
4. `useShadowing` controls the YouTube IFrame Player: seek to an occurrence's timestamp, play for `duration` seconds, then auto-pause using a polling interval
5. Dictionary data for the searched word is fetched client-side from the Free Dictionary API (`lib/dictionary.ts`) — no API key required

### Key design decisions

**Server-side API routes** (`src/app/api/`) exist solely to protect the YouTube API key. The transcript endpoint returns `{ entries: TranscriptEntry[] }` where timestamps are in **seconds** (converted from the library's milliseconds). The search endpoint caches results for 1 hour (`next: { revalidate: 3600 }`) to conserve the 10,000 unit/day YouTube quota.

**`useShadowing`** uses `setInterval` polling (100ms) to detect when `getCurrentTime() >= targetTime` and then pauses the player. This is necessary because the YouTube IFrame API does not support native timed callbacks.

**`useYouTubePlayer`** loads the YouTube IFrame API script once into `<head>` and wraps the raw `YT.Player` instance behind a stable `YouTubePlayerRef` interface. When switching videos, it calls `loadVideoById` on the existing player instance rather than destroying and recreating it.

**Accent filtering** is implemented in `/api/search` by appending a keyword to the search query (e.g., `"abroad American English"`). The accent options are defined in `lib/accent-filters.ts` and are designed to be extended for other languages in the future.

**localStorage** (`lib/local-storage.ts`) persists search history (last 20 entries). Authentication is intentionally deferred — all user state lives in the browser.

### Adding a new accent / language

Add an entry to `ACCENT_OPTIONS` in `src/lib/accent-filters.ts` and a corresponding keyword in the `ACCENT_KEYWORDS` map in `src/app/api/search/route.ts`.
