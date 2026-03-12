'use client'

import { useCallback, useState } from 'react'
import { VideoResult, Accent, TranscriptEntry, WordOccurrence, SearchState } from '@/types'
import { searchVideos, fetchTranscript } from '@/lib/youtube-api'
import { findWordOccurrences } from '@/lib/transcript-utils'
import { addSearchHistory } from '@/lib/local-storage'

interface UseSearchReturn {
  searchState: SearchState
  transcript: TranscriptEntry[]
  occurrences: WordOccurrence[]
  currentOccurrenceIndex: number
  search: (query: string, accent: Accent) => Promise<void>
  selectVideo: (index: number) => Promise<void>
  nextVideo: () => void
  prevVideo: () => void
  nextOccurrence: () => void
  prevOccurrence: () => void
  setAccent: (accent: Accent) => void
}

const INITIAL_STATE: SearchState = {
  query: '',
  accent: 'all',
  results: [],
  totalResults: 0,
  currentIndex: 0,
  isLoading: false,
  error: null,
  nextPageToken: null,
}

export function useSearch(): UseSearchReturn {
  const [searchState, setSearchState] = useState<SearchState>(INITIAL_STATE)
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([])
  const [occurrences, setOccurrences] = useState<WordOccurrence[]>([])
  const [currentOccurrenceIndex, setCurrentOccurrenceIndex] = useState(0)

  const loadTranscript = useCallback(
    async (video: VideoResult, query: string) => {
      const entries = await fetchTranscript(video.videoId)
      setTranscript(entries)
      const found = findWordOccurrences(entries, query)
      setOccurrences(found)
      setCurrentOccurrenceIndex(0)
    },
    []
  )

  const search = useCallback(async (query: string, accent: Accent) => {
    if (!query.trim()) return
    setSearchState((s) => ({ ...s, isLoading: true, error: null, query, accent }))
    setTranscript([])
    setOccurrences([])

    try {
      const data = await searchVideos(query, accent)
      setSearchState((s) => ({
        ...s,
        results: data.results,
        totalResults: data.totalResults,
        currentIndex: 0,
        isLoading: false,
        nextPageToken: data.nextPageToken,
      }))
      addSearchHistory(query, accent)

      if (data.results.length > 0) {
        await loadTranscript(data.results[0], query)
      }
    } catch (err) {
      setSearchState((s) => ({
        ...s,
        isLoading: false,
        error: err instanceof Error ? err.message : 'Search failed',
      }))
    }
  }, [loadTranscript])

  const selectVideo = useCallback(
    async (index: number) => {
      const { results, query } = searchState
      if (index < 0 || index >= results.length) return
      setSearchState((s) => ({ ...s, currentIndex: index }))
      await loadTranscript(results[index], query)
    },
    [searchState, loadTranscript]
  )

  const nextVideo = useCallback(() => {
    const { currentIndex, results } = searchState
    if (currentIndex < results.length - 1) {
      selectVideo(currentIndex + 1)
    }
  }, [searchState, selectVideo])

  const prevVideo = useCallback(() => {
    const { currentIndex } = searchState
    if (currentIndex > 0) {
      selectVideo(currentIndex - 1)
    }
  }, [searchState, selectVideo])

  const nextOccurrence = useCallback(() => {
    setCurrentOccurrenceIndex((i) => Math.min(i + 1, occurrences.length - 1))
  }, [occurrences.length])

  const prevOccurrence = useCallback(() => {
    setCurrentOccurrenceIndex((i) => Math.max(i - 1, 0))
  }, [])

  const setAccent = useCallback((accent: Accent) => {
    setSearchState((s) => ({ ...s, accent }))
  }, [])

  return {
    searchState,
    transcript,
    occurrences,
    currentOccurrenceIndex,
    search,
    selectVideo,
    nextVideo,
    prevVideo,
    nextOccurrence,
    prevOccurrence,
    setAccent,
  }
}
