import { NextRequest, NextResponse } from 'next/server'

// Accent → search query keyword mappings
const ACCENT_KEYWORDS: Record<string, string> = {
  us: 'American English',
  uk: 'British English',
  au: 'Australian English',
  all: '',
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q')
  const accent = searchParams.get('accent') ?? 'all'
  const pageToken = searchParams.get('pageToken') ?? ''

  if (!query) {
    return NextResponse.json({ error: 'Query parameter "q" is required' }, { status: 400 })
  }

  const apiKey = process.env.YOUTUBE_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: 'YouTube API key not configured' }, { status: 500 })
  }

  const accentKeyword = ACCENT_KEYWORDS[accent] ?? ''
  const fullQuery = accentKeyword ? `${query} ${accentKeyword}` : query

  const params = new URLSearchParams({
    part: 'snippet',
    q: fullQuery,
    type: 'video',
    videoCaption: 'closedCaption',
    maxResults: '25',
    relevanceLanguage: 'en',
    key: apiKey,
  })

  if (pageToken) {
    params.set('pageToken', pageToken)
  }

  try {
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?${params.toString()}`,
      { next: { revalidate: 3600 } } // cache 1 hour to save quota
    )

    if (!response.ok) {
      const errorData = await response.json()
      console.error('YouTube API error:', errorData)
      return NextResponse.json(
        { error: errorData?.error?.message ?? 'YouTube API error' },
        { status: response.status }
      )
    }

    const data = await response.json()

    const results = (data.items ?? []).map((item: YouTubeSearchItem) => ({
      videoId: item.id.videoId,
      title: item.snippet.title,
      channelTitle: item.snippet.channelTitle,
      publishedAt: item.snippet.publishedAt,
      thumbnail: item.snippet.thumbnails?.medium?.url ?? item.snippet.thumbnails?.default?.url ?? '',
      description: item.snippet.description,
    }))

    return NextResponse.json({
      results,
      totalResults: data.pageInfo?.totalResults ?? 0,
      nextPageToken: data.nextPageToken ?? null,
      prevPageToken: data.prevPageToken ?? null,
    })
  } catch (error) {
    console.error('Search API error:', error)
    return NextResponse.json({ error: 'Failed to fetch search results' }, { status: 500 })
  }
}

interface YouTubeSearchItem {
  id: { videoId: string }
  snippet: {
    title: string
    channelTitle: string
    publishedAt: string
    description: string
    thumbnails: {
      default?: { url: string }
      medium?: { url: string }
      high?: { url: string }
    }
  }
}
