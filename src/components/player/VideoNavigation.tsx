'use client'

import { VideoResult } from '@/types'

interface VideoNavigationProps {
  currentIndex: number
  totalResults: number
  currentVideo: VideoResult | null
  onPrev: () => void
  onNext: () => void
}

export function VideoNavigation({
  currentIndex,
  totalResults,
  currentVideo,
  onPrev,
  onNext,
}: VideoNavigationProps) {
  const displayIndex = currentIndex + 1

  return (
    <div className="flex items-center justify-between gap-4">
      {/* Prev/Next + counter */}
      <div className="flex items-center gap-3">
        <button
          onClick={onPrev}
          disabled={currentIndex === 0}
          className="
            flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm
            bg-white/10 hover:bg-white/20 text-white
            disabled:opacity-30 disabled:cursor-not-allowed transition-colors
          "
        >
          <ChevronLeftIcon />
          Prev
        </button>

        <span className="text-white/60 text-sm min-w-fit">
          <span className="text-white font-semibold">{displayIndex}</span>
          {' '}of{' '}
          <span className="text-white font-semibold">{totalResults.toLocaleString()}</span>
        </span>

        <button
          onClick={onNext}
          disabled={currentIndex >= totalResults - 1}
          className="
            flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm
            bg-white/10 hover:bg-white/20 text-white
            disabled:opacity-30 disabled:cursor-not-allowed transition-colors
          "
        >
          Next
          <ChevronRightIcon />
        </button>
      </div>

      {/* Channel info */}
      {currentVideo && (
        <div className="text-right min-w-0">
          <p className="text-white/80 text-sm font-medium truncate">{currentVideo.channelTitle}</p>
          <p className="text-white/40 text-xs truncate">{currentVideo.title}</p>
        </div>
      )}
    </div>
  )
}

function ChevronLeftIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6z" />
    </svg>
  )
}

function ChevronRightIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z" />
    </svg>
  )
}
