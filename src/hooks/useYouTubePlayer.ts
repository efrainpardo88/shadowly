'use client'

import { useRef, useCallback, useEffect } from 'react'
import { YouTubePlayerRef } from '@/types'

declare global {
  interface Window {
    YT: {
      Player: new (elementId: string, options: YTPlayerOptions) => YTPlayer
      PlayerState: {
        UNSTARTED: number
        ENDED: number
        PLAYING: number
        PAUSED: number
        BUFFERING: number
        CUED: number
      }
    }
    onYouTubeIframeAPIReady: () => void
  }
}

interface YTPlayerOptions {
  videoId: string
  playerVars?: Record<string, string | number>
  events?: {
    onReady?: (event: { target: YTPlayer }) => void
    onStateChange?: (event: { data: number }) => void
  }
}

interface YTPlayer {
  playVideo: () => void
  pauseVideo: () => void
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void
  getCurrentTime: () => number
  getDuration: () => number
  getPlayerState: () => number
  destroy: () => void
  loadVideoById: (videoId: string, startSeconds?: number) => void
}

interface UseYouTubePlayerOptions {
  onStateChange?: (state: number) => void
  onReady?: () => void
}

export function useYouTubePlayer(options: UseYouTubePlayerOptions = {}) {
  const playerRef = useRef<YTPlayer | null>(null)
  const apiLoadedRef = useRef(false)

  const loadAPI = useCallback(() => {
    if (apiLoadedRef.current || document.getElementById('youtube-iframe-api')) return

    const tag = document.createElement('script')
    tag.id = 'youtube-iframe-api'
    tag.src = 'https://www.youtube.com/iframe_api'
    document.head.appendChild(tag)
  }, [])

  useEffect(() => {
    loadAPI()
  }, [loadAPI])

  const initPlayer = useCallback(
    (elementId: string, videoId: string) => {
      const create = () => {
        if (playerRef.current) {
          playerRef.current.destroy()
        }
        playerRef.current = new window.YT.Player(elementId, {
          videoId,
          playerVars: {
            autoplay: 0,
            controls: 1,
            rel: 0,
            modestbranding: 1,
            enablejsapi: 1,
          },
          events: {
            onReady: () => {
              apiLoadedRef.current = true
              options.onReady?.()
            },
            onStateChange: (e) => {
              options.onStateChange?.(e.data)
            },
          },
        })
      }

      if (window.YT?.Player) {
        create()
      } else {
        window.onYouTubeIframeAPIReady = create
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )

  const getPlayer = useCallback((): YouTubePlayerRef | null => {
    if (!playerRef.current) return null
    return {
      playVideo: () => playerRef.current!.playVideo(),
      pauseVideo: () => playerRef.current!.pauseVideo(),
      seekTo: (s, a) => playerRef.current!.seekTo(s, a),
      getCurrentTime: () => playerRef.current!.getCurrentTime(),
      getDuration: () => playerRef.current!.getDuration(),
      getPlayerState: () => playerRef.current!.getPlayerState(),
    }
  }, [])

  const loadVideo = useCallback((videoId: string, startSeconds = 0) => {
    playerRef.current?.loadVideoById(videoId, startSeconds)
  }, [])

  return { initPlayer, getPlayer, loadVideo }
}
