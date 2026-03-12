import { VideoResult, Accent, TranscriptEntry } from '@/types'

interface SearchResponse {
  results: VideoResult[]
  totalResults: number
  nextPageToken: string | null
  prevPageToken: string | null
}

export async function searchVideos(
  query: string,
  accent: Accent,
  pageToken?: string
): Promise<SearchResponse> {
  const params = new URLSearchParams({ q: query, accent })
  if (pageToken) params.set('pageToken', pageToken)

  const res = await fetch(`/api/search?${params.toString()}`)
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.error ?? 'Search failed')
  }
  return res.json()
}

export async function fetchTranscript(videoId: string): Promise<TranscriptEntry[]> {
  const res = await fetch(`/api/transcript/${videoId}`)
  if (!res.ok) return []
  const data = await res.json()
  return data.entries ?? []
}
