'use client'

import { WordOccurrence } from '@/types'

interface TranscriptDisplayProps {
  query: string
  occurrences: WordOccurrence[]
  currentOccurrenceIndex: number
  onSelectOccurrence: (index: number) => void
}

export function TranscriptDisplay({
  query,
  occurrences,
  currentOccurrenceIndex,
  onSelectOccurrence,
}: TranscriptDisplayProps) {
  if (!query) return null

  if (occurrences.length === 0) {
    return (
      <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-white/40 text-sm text-center">
        No occurrences of &ldquo;<span className="text-white/60">{query}</span>&rdquo; found in this video&apos;s captions.
      </div>
    )
  }

  const current = occurrences[currentOccurrenceIndex]

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col gap-3">
      {/* Occurrence navigation */}
      <div className="flex items-center justify-between">
        <span className="text-white/40 text-xs uppercase tracking-wide">Transcript</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onSelectOccurrence(Math.max(0, currentOccurrenceIndex - 1))}
            disabled={currentOccurrenceIndex === 0}
            className="text-white/40 hover:text-white disabled:opacity-30 transition-colors"
          >
            <ChevronUpIcon />
          </button>
          <span className="text-white/60 text-xs">
            <span className="text-white">{currentOccurrenceIndex + 1}</span>
            {' / '}
            <span className="text-white">{occurrences.length}</span>
            {' occurrence'}
            {occurrences.length !== 1 ? 's' : ''}
          </span>
          <button
            onClick={() => onSelectOccurrence(Math.min(occurrences.length - 1, currentOccurrenceIndex + 1))}
            disabled={currentOccurrenceIndex === occurrences.length - 1}
            className="text-white/40 hover:text-white disabled:opacity-30 transition-colors"
          >
            <ChevronDownIcon />
          </button>
        </div>
      </div>

      {/* Context sentence with highlighted word */}
      {current && (
        <p className="text-white/80 text-base leading-relaxed">
          {current.contextText.slice(0, current.wordStart)}
          <mark className="bg-yellow-400 text-black font-semibold rounded px-0.5">
            {current.contextText.slice(current.wordStart, current.wordEnd)}
          </mark>
          {current.contextText.slice(current.wordEnd)}
        </p>
      )}

      {/* Timestamp */}
      {current && (
        <span className="text-white/30 text-xs">
          at {formatTime(current.start)}
        </span>
      )}
    </div>
  )
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

function ChevronUpIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 8l-6 6 1.41 1.41L12 10.83l4.59 4.58L18 14z" />
    </svg>
  )
}

function ChevronDownIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z" />
    </svg>
  )
}
