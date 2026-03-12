import { SearchHistoryEntry, Accent } from '@/types'

const HISTORY_KEY = 'shadowly_search_history'
const MAX_HISTORY = 20

export function getSearchHistory(): SearchHistoryEntry[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) ?? '[]')
  } catch {
    return []
  }
}

export function addSearchHistory(query: string, accent: Accent): void {
  if (typeof window === 'undefined') return
  const history = getSearchHistory()
  const entry: SearchHistoryEntry = { query, accent, timestamp: Date.now() }
  // Remove duplicate if exists
  const filtered = history.filter((h) => h.query.toLowerCase() !== query.toLowerCase())
  const updated = [entry, ...filtered].slice(0, MAX_HISTORY)
  localStorage.setItem(HISTORY_KEY, JSON.stringify(updated))
}

export function clearSearchHistory(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(HISTORY_KEY)
}
