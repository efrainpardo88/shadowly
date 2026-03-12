'use client'

import { Accent } from '@/types'
import { ACCENT_OPTIONS } from '@/lib/accent-filters'

interface AccentFilterProps {
  value: Accent
  onChange: (accent: Accent) => void
}

export function AccentFilter({ value, onChange }: AccentFilterProps) {
  return (
    <div className="flex gap-1">
      {ACCENT_OPTIONS.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={`
            px-3 py-1 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5
            ${
              value === option.value
                ? 'bg-yellow-400 text-black'
                : 'text-white/60 hover:text-white hover:bg-white/10'
            }
          `}
        >
          <span>{option.flag}</span>
          <span>{option.label}</span>
        </button>
      ))}
    </div>
  )
}
