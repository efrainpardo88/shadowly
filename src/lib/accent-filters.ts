import { AccentOption } from '@/types'

// Designed to be extensible: add new languages by extending this map
export const ACCENT_OPTIONS: AccentOption[] = [
  { value: 'all', label: 'All', flag: '🌍' },
  { value: 'us', label: 'American', flag: '🇺🇸' },
  { value: 'uk', label: 'British', flag: '🇬🇧' },
  { value: 'au', label: 'Australian', flag: '🇦🇺' },
]
