'use client'

import { DictionaryEntry } from '@/types'

interface NearbyWordsProps {
  entry: DictionaryEntry | null
  query: string
  onWordClick: (word: string) => void
}

export function NearbyWords({ entry, query, onWordClick }: NearbyWordsProps) {
  if (!query || !entry) return null

  // Collect unique synonyms and antonyms across all meanings
  const synonyms = [
    ...new Set(
      entry.meanings.flatMap((m) => [
        ...m.synonyms,
        ...m.definitions.flatMap((d) => d.synonyms),
      ])
    ),
  ].slice(0, 10)

  const antonyms = [
    ...new Set(
      entry.meanings.flatMap((m) => [
        ...m.antonyms,
        ...m.definitions.flatMap((d) => d.antonyms),
      ])
    ),
  ].slice(0, 10)

  if (synonyms.length === 0 && antonyms.length === 0) return null

  return (
    <section className="bg-white/5 border border-white/10 rounded-xl p-4">
      <h2 className="text-white/40 text-xs uppercase tracking-wide mb-3">Nearby words</h2>

      {synonyms.length > 0 && (
        <div className="mb-3">
          <span className="text-white/40 text-xs mb-2 block">Synonyms</span>
          <div className="flex flex-wrap gap-2">
            {synonyms.map((word) => (
              <WordChip key={word} word={word} onClick={onWordClick} color="blue" />
            ))}
          </div>
        </div>
      )}

      {antonyms.length > 0 && (
        <div>
          <span className="text-white/40 text-xs mb-2 block">Antonyms</span>
          <div className="flex flex-wrap gap-2">
            {antonyms.map((word) => (
              <WordChip key={word} word={word} onClick={onWordClick} color="red" />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

function WordChip({
  word,
  onClick,
  color,
}: {
  word: string
  onClick: (w: string) => void
  color: 'blue' | 'red'
}) {
  const style =
    color === 'blue'
      ? 'bg-blue-500/20 text-blue-300 hover:bg-blue-500/30'
      : 'bg-red-500/20 text-red-300 hover:bg-red-500/30'

  return (
    <button
      onClick={() => onClick(word)}
      className={`px-2.5 py-1 rounded-full text-xs transition-colors ${style}`}
    >
      {word}
    </button>
  )
}
