'use client'

import { useEffect, useRef } from 'react'
import { useYouTubePlayer } from '@/hooks/useYouTubePlayer'
import { YouTubePlayerRef } from '@/types'

interface VideoPlayerProps {
  videoId: string
  onPlayerReady: (player: YouTubePlayerRef) => void
  onStateChange: (state: number) => void
}

export function VideoPlayer({ videoId, onPlayerReady, onStateChange }: VideoPlayerProps) {
  const { initPlayer, getPlayer, loadVideo } = useYouTubePlayer({
    onReady: () => {
      const p = getPlayer()
      if (p) onPlayerReady(p)
    },
    onStateChange,
  })

  const prevVideoId = useRef<string>('')
  const containerRef = useRef<HTMLDivElement>(null)
  const initialized = useRef(false)

  useEffect(() => {
    if (!videoId) return

    if (!initialized.current) {
      initialized.current = true
      initPlayer('yt-player', videoId)
      prevVideoId.current = videoId
    } else if (videoId !== prevVideoId.current) {
      loadVideo(videoId)
      prevVideoId.current = videoId
    }
  }, [videoId, initPlayer, loadVideo])

  return (
    <div ref={containerRef} className="relative w-full aspect-video bg-black rounded-xl overflow-hidden">
      <div id="yt-player" className="w-full h-full" />
      {!videoId && (
        <div className="absolute inset-0 flex items-center justify-center text-white/40 text-sm">
          Search a word to load a video
        </div>
      )}
    </div>
  )
}
