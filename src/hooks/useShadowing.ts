'use client'

import { useRef, useCallback, useState } from 'react'
import { YouTubePlayerRef } from '@/types'

interface UseShadowingOptions {
  getPlayer: () => YouTubePlayerRef | null
}

export function useShadowing({ getPlayer }: UseShadowingOptions) {
  const [duration, setDurationState] = useState(3)
  const [isPlaying, setIsPlaying] = useState(false)
  const startTimestampRef = useRef<number>(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  /** Start watching: pause the player after `duration` seconds */
  const startTimer = useCallback(
    (player: YouTubePlayerRef, targetTime: number) => {
      clearTimer()
      intervalRef.current = setInterval(() => {
        const current = player.getCurrentTime()
        if (current >= targetTime) {
          player.pauseVideo()
          setIsPlaying(false)
          clearTimer()
        }
      }, 100)
    },
    [clearTimer]
  )

  /**
   * Called when a new word occurrence is loaded.
   * Seeks to startTime and auto-pauses after `duration` seconds.
   */
  const loadOccurrence = useCallback(
    (startTime: number) => {
      startTimestampRef.current = startTime
      const player = getPlayer()
      if (!player) return
      clearTimer()
      player.seekTo(startTime, true)
      player.playVideo()
      setIsPlaying(true)
      startTimer(player, startTime + duration)
    },
    [duration, getPlayer, clearTimer, startTimer]
  )

  /** Restart: go back to the first occurrence timestamp */
  const restart = useCallback(() => {
    const player = getPlayer()
    if (!player) return
    clearTimer()
    player.seekTo(startTimestampRef.current, true)
    player.playVideo()
    setIsPlaying(true)
    startTimer(player, startTimestampRef.current + duration)
  }, [duration, getPlayer, clearTimer, startTimer])

  /** Play the next X seconds from current position */
  const playNext = useCallback(() => {
    const player = getPlayer()
    if (!player) return
    clearTimer()
    const current = player.getCurrentTime()
    player.seekTo(current, true)
    player.playVideo()
    setIsPlaying(true)
    startTimer(player, current + duration)
  }, [duration, getPlayer, clearTimer, startTimer])

  /** Rewind X seconds and play for X seconds */
  const playPrev = useCallback(() => {
    const player = getPlayer()
    if (!player) return
    clearTimer()
    const current = player.getCurrentTime()
    const target = Math.max(0, current - duration)
    player.seekTo(target, true)
    player.playVideo()
    setIsPlaying(true)
    startTimer(player, target + duration)
  }, [duration, getPlayer, clearTimer, startTimer])

  /** Play the rest of the video without stopping */
  const playAll = useCallback(() => {
    const player = getPlayer()
    if (!player) return
    clearTimer()
    player.playVideo()
    setIsPlaying(true)
  }, [getPlayer, clearTimer])

  const setDuration = useCallback((val: number) => {
    if (Number.isInteger(val) && val > 0) {
      setDurationState(val)
    }
  }, [])

  /** Called from the player's onStateChange to sync isPlaying */
  const handlePlayerStateChange = useCallback(
    (state: number) => {
      // PLAYING = 1, PAUSED = 2, ENDED = 0
      if (state === 2 || state === 0) {
        setIsPlaying(false)
        clearTimer()
      } else if (state === 1) {
        setIsPlaying(true)
      }
    },
    [clearTimer]
  )

  return {
    duration,
    setDuration,
    isPlaying,
    loadOccurrence,
    restart,
    playNext,
    playPrev,
    playAll,
    handlePlayerStateChange,
  }
}
