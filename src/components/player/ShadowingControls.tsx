'use client'

import { ChangeEvent } from 'react'

interface ShadowingControlsProps {
  duration: number
  isPlaying: boolean
  hasVideo: boolean
  onDurationChange: (val: number) => void
  onRestart: () => void
  onPlayPrev: () => void
  onPlayNext: () => void
  onPlayAll: () => void
}

export function ShadowingControls({
  duration,
  isPlaying,
  hasVideo,
  onDurationChange,
  onRestart,
  onPlayPrev,
  onPlayNext,
  onPlayAll,
}: ShadowingControlsProps) {
  const handleDurationInput = (e: ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '') // strip non-digits
    const val = parseInt(raw, 10)
    if (!isNaN(val) && val > 0) {
      onDurationChange(val)
    }
  }

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col gap-4">
      {/* Duration input */}
      <div className="flex items-center gap-3">
        <span className="text-white/60 text-sm flex-shrink-0">Shadowing duration:</span>
        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          value={duration}
          onChange={handleDurationInput}
          className="
            w-16 text-center bg-white/10 text-white border border-white/20 rounded-lg
            py-1 px-2 text-sm focus:outline-none focus:border-yellow-400/60
          "
        />
        <span className="text-white/40 text-sm">seconds</span>
      </div>

      {/* Control buttons */}
      <div className="flex flex-wrap gap-2">
        <ControlButton
          onClick={onRestart}
          disabled={!hasVideo}
          title={`Restart from beginning`}
          icon={<RestartIcon />}
          label="Restart"
          variant="secondary"
        />
        <ControlButton
          onClick={onPlayPrev}
          disabled={!hasVideo}
          title={`Rewind ${duration}s`}
          icon={<PrevIcon />}
          label={`-${duration}s`}
          variant="secondary"
        />
        <ControlButton
          onClick={onPlayNext}
          disabled={!hasVideo}
          title={`Play next ${duration}s`}
          icon={isPlaying ? <PauseIcon /> : <PlayIcon />}
          label={isPlaying ? 'Pause' : `+${duration}s`}
          variant="primary"
        />
        <ControlButton
          onClick={onPlayAll}
          disabled={!hasVideo}
          title="Play entire video"
          icon={<PlayAllIcon />}
          label="Play all"
          variant="secondary"
        />
      </div>
    </div>
  )
}

interface ControlButtonProps {
  onClick: () => void
  disabled: boolean
  title: string
  icon: React.ReactNode
  label: string
  variant: 'primary' | 'secondary'
}

function ControlButton({ onClick, disabled, title, icon, label, variant }: ControlButtonProps) {
  const base = 'flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed'
  const styles =
    variant === 'primary'
      ? `${base} bg-yellow-400 hover:bg-yellow-300 text-black`
      : `${base} bg-white/10 hover:bg-white/20 text-white`

  return (
    <button onClick={onClick} disabled={disabled} title={title} className={styles}>
      {icon}
      <span>{label}</span>
    </button>
  )
}

// ─── Icons ─────────────────────────────────────────────────────────────────────

function RestartIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
    </svg>
  )
}

function PrevIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
    </svg>
  )
}

function PlayAllIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M4 18l8.5-6L4 6v12zm9-12v12l8.5-6L13 6z" />
    </svg>
  )
}
