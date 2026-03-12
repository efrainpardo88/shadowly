'use client'

import { useState, FormEvent } from 'react'
import { Accent } from '@/types'

interface SearchBarProps {
  defaultValue?: string
  accent: Accent
  onSearch: (query: string, accent: Accent) => void
  isLoading: boolean
}

export function SearchBar({ defaultValue = '', accent, onSearch, isLoading }: SearchBarProps) {
  const [value, setValue] = useState(defaultValue)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (value.trim()) onSearch(value.trim(), accent)
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search a word or phrase..."
        className="
          flex-1 bg-white/10 text-white placeholder-white/40
          border border-white/20 rounded-lg px-4 py-2
          focus:outline-none focus:border-yellow-400/60 focus:bg-white/15
          transition-colors text-sm
        "
      />
      <button
        type="submit"
        disabled={isLoading || !value.trim()}
        className="
          bg-yellow-400 hover:bg-yellow-300 disabled:bg-yellow-400/40
          text-black font-semibold px-5 py-2 rounded-lg
          transition-colors text-sm flex-shrink-0 disabled:cursor-not-allowed
        "
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <Spinner /> Searching...
          </span>
        ) : (
          'Search'
        )}
      </button>
    </form>
  )
}

function Spinner() {
  return (
    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v8H4z"
      />
    </svg>
  )
}
