'use client'

import { SearchBar } from '@/components/search/SearchBar'
import { AccentFilter } from '@/components/search/AccentFilter'
import { Accent } from '@/types'

interface HeaderProps {
  query: string
  accent: Accent
  onSearch: (query: string, accent: Accent) => void
  onAccentChange: (accent: Accent) => void
  isLoading: boolean
}

export function Header({ query, accent, onSearch, onAccentChange, isLoading }: HeaderProps) {
  return (
    <header className="bg-[#0f0f1a] border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-6">
        {/* Logo */}
        <div className="flex-shrink-0">
          <span className="text-2xl font-bold tracking-tight">
            <span className="text-white">Shadow</span>
            <span className="text-yellow-400">ly</span>
          </span>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-2xl">
          <SearchBar
            defaultValue={query}
            accent={accent}
            onSearch={onSearch}
            isLoading={isLoading}
          />
        </div>
      </div>

      {/* Accent filter tabs */}
      <div className="max-w-7xl mx-auto px-4 pb-2">
        <AccentFilter value={accent} onChange={onAccentChange} />
      </div>
    </header>
  )
}
