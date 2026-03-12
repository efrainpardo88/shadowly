'use client'

import { DictionaryEntry } from '@/types'

interface DefinitionPanelProps {
  entry: DictionaryEntry | null
  isLoading: boolean
  query: string
}

export function DefinitionPanel({ entry, isLoading, query }: DefinitionPanelProps) {
  if (!query) return null

  return (
    <section className="bg-white/5 border border-white/10 rounded-xl p-4">
      <h2 className="text-white/40 text-xs uppercase tracking-wide mb-3">Definition</h2>

      {isLoading && <p className="text-white/40 text-sm">Loading...</p>}

      {!isLoading && !entry && (
        <p className="text-white/40 text-sm">
          No definition found for &ldquo;<span className="text-white/60">{query}</span>&rdquo;.
        </p>
      )}

      {!isLoading && entry && (
        <div className="flex flex-col gap-3">
          {entry.meanings.slice(0, 3).map((meaning, i) => (
            <div key={i}>
              <span className="text-yellow-400/80 text-xs italic mb-1 block">
                {meaning.partOfSpeech}
              </span>
              <ol className="list-decimal list-inside space-y-1">
                {meaning.definitions.slice(0, 3).map((def, j) => (
                  <li key={j} className="text-white/70 text-sm leading-relaxed">
                    {def.definition}
                    {def.example && (
                      <span className="block text-white/40 text-xs mt-0.5 pl-4 italic">
                        &ldquo;{def.example}&rdquo;
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
