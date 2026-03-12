// ─── Video & Search ───────────────────────────────────────────────────────────

export type Accent = 'us' | 'uk' | 'au' | 'all'

export interface AccentOption {
  value: Accent
  label: string
  flag: string
}

export interface VideoResult {
  videoId: string
  title: string
  channelTitle: string
  publishedAt: string
  thumbnail: string
  description: string
}

export interface SearchState {
  query: string
  accent: Accent
  results: VideoResult[]
  totalResults: number
  currentIndex: number
  isLoading: boolean
  error: string | null
  nextPageToken: string | null
}

// ─── Transcript ───────────────────────────────────────────────────────────────

export interface TranscriptEntry {
  text: string
  start: number   // seconds
  duration: number
}

export interface WordOccurrence {
  index: number           // occurrence number (0-based)
  start: number           // timestamp in seconds
  duration: number
  contextText: string     // full sentence/phrase context
  wordStart: number       // char index of word in contextText
  wordEnd: number         // char end of word in contextText
}

// ─── Shadowing Controls ──────────────────────────────────────────────────────

export interface ShadowingState {
  duration: number          // seconds to play before auto-pause
  startTimestamp: number    // where the current word occurrence starts
  isPlaying: boolean
}

// ─── YouTube Player ──────────────────────────────────────────────────────────

export type PlayerState = 'unstarted' | 'ended' | 'playing' | 'paused' | 'buffering' | 'cued'

export interface YouTubePlayerRef {
  playVideo: () => void
  pauseVideo: () => void
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void
  getCurrentTime: () => number
  getDuration: () => number
  getPlayerState: () => number
}

// ─── Dictionary ───────────────────────────────────────────────────────────────

export interface Phonetic {
  text?: string
  audio?: string
}

export interface Definition {
  definition: string
  example?: string
  synonyms: string[]
  antonyms: string[]
}

export interface Meaning {
  partOfSpeech: string
  definitions: Definition[]
  synonyms: string[]
  antonyms: string[]
}

export interface DictionaryEntry {
  word: string
  phonetic?: string
  phonetics: Phonetic[]
  meanings: Meaning[]
  sourceUrls: string[]
}

// ─── Local Storage ───────────────────────────────────────────────────────────

export interface SearchHistoryEntry {
  query: string
  accent: Accent
  timestamp: number
}
