'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { VideoPlayer } from '@/components/player/VideoPlayer'
import { ShadowingControls } from '@/components/player/ShadowingControls'
import { VideoNavigation } from '@/components/player/VideoNavigation'
import { TranscriptDisplay } from '@/components/player/TranscriptDisplay'
import { DefinitionPanel } from '@/components/info/DefinitionPanel'
import { PhoneticPanel } from '@/components/info/PhoneticPanel'
import { NearbyWords } from '@/components/info/NearbyWords'
import { TipsPanel } from '@/components/info/TipsPanel'
import { useSearch } from '@/hooks/useSearch'
import { useShadowing } from '@/hooks/useShadowing'
import { lookupWord } from '@/lib/dictionary'
import { DictionaryEntry, YouTubePlayerRef, Accent } from '@/types'

export default function Home() {
  const {
    searchState,
    occurrences,
    currentOccurrenceIndex,
    search,
    nextVideo,
    prevVideo,
    nextOccurrence,
    prevOccurrence,
    setAccent,
  } = useSearch()

  const playerRef = useRef<YouTubePlayerRef | null>(null)
  const getPlayer = useCallback(() => playerRef.current, [])

  const {
    duration,
    setDuration,
    isPlaying,
    loadOccurrence,
    restart,
    playNext,
    playPrev,
    playAll,
    handlePlayerStateChange,
  } = useShadowing({ getPlayer })

  const [dictEntry, setDictEntry] = useState<DictionaryEntry | null>(null)
  const [dictLoading, setDictLoading] = useState(false)

  // Load dictionary when query changes
  useEffect(() => {
    if (!searchState.query) {
      setDictEntry(null)
      return
    }
    setDictLoading(true)
    lookupWord(searchState.query).then((entry) => {
      setDictEntry(entry)
      setDictLoading(false)
    })
  }, [searchState.query])

  // When occurrence changes, seek to its timestamp
  useEffect(() => {
    const occ = occurrences[currentOccurrenceIndex]
    if (occ && playerRef.current) {
      loadOccurrence(occ.start)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentOccurrenceIndex, occurrences])

  const handlePlayerReady = useCallback(
    (player: YouTubePlayerRef) => {
      playerRef.current = player
      const occ = occurrences[0]
      if (occ) loadOccurrence(occ.start)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [occurrences]
  )

  const handleSearch = useCallback(
    (query: string, accent: Accent) => search(query, accent),
    [search]
  )

  const handleWordClick = useCallback(
    (word: string) => search(word, searchState.accent),
    [search, searchState.accent]
  )

  const handleSelectOccurrence = useCallback(
    (index: number) => {
      if (index < currentOccurrenceIndex) prevOccurrence()
      else nextOccurrence()
    },
    [currentOccurrenceIndex, prevOccurrence, nextOccurrence]
  )

  const currentVideo = searchState.results[searchState.currentIndex] ?? null

  return (
    <div className="flex flex-col min-h-screen">
      <Header
        query={searchState.query}
        accent={searchState.accent}
        onSearch={handleSearch}
        onAccentChange={(accent) => {
          setAccent(accent)
          if (searchState.query) search(searchState.query, accent)
        }}
        isLoading={searchState.isLoading}
      />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6">
        {/* Error */}
        {searchState.error && (
          <div className="mb-4 bg-red-500/20 border border-red-500/30 text-red-300 rounded-xl px-4 py-3 text-sm">
            {searchState.error}
          </div>
        )}

        {/* Empty state */}
        {!searchState.query && <EmptyState />}

        {/* Results */}
        {searchState.query && (
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left column */}
            <div className="flex-1 flex flex-col gap-4 min-w-0">
              {searchState.results.length > 0 && (
                <VideoNavigation
                  currentIndex={searchState.currentIndex}
                  totalResults={searchState.totalResults}
                  currentVideo={currentVideo}
                  onPrev={prevVideo}
                  onNext={nextVideo}
                />
              )}

              {currentVideo ? (
                <VideoPlayer
                  videoId={currentVideo.videoId}
                  onPlayerReady={handlePlayerReady}
                  onStateChange={handlePlayerStateChange}
                />
              ) : searchState.isLoading ? (
                <div className="aspect-video bg-white/5 rounded-xl animate-pulse" />
              ) : (
                <div className="aspect-video bg-white/5 rounded-xl flex items-center justify-center text-white/30 text-sm">
                  No videos found for &ldquo;{searchState.query}&rdquo;
                </div>
              )}

              <ShadowingControls
                duration={duration}
                isPlaying={isPlaying}
                hasVideo={!!currentVideo}
                onDurationChange={setDuration}
                onRestart={restart}
                onPlayPrev={playPrev}
                onPlayNext={playNext}
                onPlayAll={playAll}
              />

              <TranscriptDisplay
                query={searchState.query}
                occurrences={occurrences}
                currentOccurrenceIndex={currentOccurrenceIndex}
                onSelectOccurrence={handleSelectOccurrence}
              />
            </div>

            {/* Right column */}
            <aside className="lg:w-80 flex-shrink-0 flex flex-col gap-4">
              <DefinitionPanel
                entry={dictEntry}
                isLoading={dictLoading}
                query={searchState.query}
              />
              <PhoneticPanel entry={dictEntry} query={searchState.query} />
              <NearbyWords
                entry={dictEntry}
                query={searchState.query}
                onWordClick={handleWordClick}
              />
              <TipsPanel />
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
      <div className="text-6xl">🎙️</div>
      <h1 className="text-2xl font-bold text-white">
        Welcome to <span className="text-yellow-400">Shadowly</span>
      </h1>
      <p className="text-white/50 max-w-md text-sm leading-relaxed">
        Search any English word or phrase to find native speakers using it in context.
        Then use the shadowing controls to practice your pronunciation.
      </p>
      <div className="flex flex-wrap gap-2 justify-center mt-2">
        {['abroad', 'although', 'regardless', 'nevertheless', 'entrepreneur'].map((w) => (
          <span key={w} className="px-3 py-1 bg-white/10 rounded-full text-white/60 text-sm">
            {w}
          </span>
        ))}
      </div>
    </div>
  )
}
