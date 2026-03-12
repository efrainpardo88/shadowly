import { NextRequest, NextResponse } from 'next/server'
import { YoutubeTranscript } from 'youtube-transcript'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ videoId: string }> }
) {
  const { videoId } = await params

  if (!videoId) {
    return NextResponse.json({ error: 'videoId is required' }, { status: 400 })
  }

  try {
    const transcript = await YoutubeTranscript.fetchTranscript(videoId, { lang: 'en' })

    const entries = transcript.map((entry) => ({
      text: entry.text,
      start: entry.offset / 1000,       // convert ms → seconds
      duration: entry.duration / 1000,  // convert ms → seconds
    }))

    return NextResponse.json({ entries })
  } catch (error) {
    console.error(`Transcript error for ${videoId}:`, error)
    // Video might not have English captions
    return NextResponse.json(
      { error: 'Transcript not available for this video', entries: [] },
      { status: 404 }
    )
  }
}
