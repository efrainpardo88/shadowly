'use client'

import { DictionaryEntry } from '@/types'

interface PhoneticPanelProps {
  entry: DictionaryEntry | null
  query: string
}

export function PhoneticPanel({ entry, query }: PhoneticPanelProps) {
  if (!query || !entry) return null

  const phonetic = entry.phonetic ?? entry.phonetics.find((p) => p.text)?.text
  const audioUrl = entry.phonetics.find((p) => p.audio)?.audio

  if (!phonetic && !audioUrl) return null

  return (
    <section className="bg-white/5 border border-white/10 rounded-xl p-4">
      <h2 className="text-white/40 text-xs uppercase tracking-wide mb-3">Phonetic</h2>

      <div className="flex items-center gap-4">
        {phonetic && (
          <span className="text-yellow-400 text-xl font-mono">{phonetic}</span>
        )}
        {audioUrl && (
          <button
            onClick={() => new Audio(audioUrl).play()}
            title="Play pronunciation"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-white text-sm transition-colors"
          >
            <SpeakerIcon />
            Listen
          </button>
        )}
      </div>

      {/* Additional phonetics */}
      {entry.phonetics.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-3">
          {entry.phonetics
            .filter((p) => p.text && p.text !== phonetic)
            .slice(0, 3)
            .map((p, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-white/50 text-sm font-mono">{p.text}</span>
                {p.audio && (
                  <button
                    onClick={() => new Audio(p.audio!).play()}
                    title="Play pronunciation"
                    className="text-white/40 hover:text-white transition-colors"
                  >
                    <SmallSpeakerIcon />
                  </button>
                )}
              </div>
            ))}
        </div>
      )}
    </section>
  )
}

function SpeakerIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
    </svg>
  )
}

function SmallSpeakerIcon() {
  return (
    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
    </svg>
  )
}
