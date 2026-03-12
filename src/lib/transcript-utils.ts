import { TranscriptEntry, WordOccurrence } from '@/types'

/**
 * Find all occurrences of a word in the transcript,
 * returning timestamp and contextual sentence for each.
 */
export function findWordOccurrences(
  transcript: TranscriptEntry[],
  word: string
): WordOccurrence[] {
  if (!word || transcript.length === 0) return []

  const normalized = word.toLowerCase().trim()
  const occurrences: WordOccurrence[] = []

  // Build a window of ~3 entries for sentence context
  for (let i = 0; i < transcript.length; i++) {
    const entry = transcript[i]
    const entryText = entry.text.toLowerCase()

    // Check if this entry contains the word (whole-word match)
    const regex = new RegExp(`\\b${escapeRegex(normalized)}\\b`, 'gi')
    if (!regex.test(entryText)) continue

    // Build context from surrounding entries
    const contextStart = Math.max(0, i - 1)
    const contextEnd = Math.min(transcript.length - 1, i + 1)
    const contextText = transcript
      .slice(contextStart, contextEnd + 1)
      .map((e) => e.text)
      .join(' ')
      .replace(/\n/g, ' ')

    // Find word position in context for highlighting
    const contextLower = contextText.toLowerCase()
    const wordRegex = new RegExp(`\\b${escapeRegex(normalized)}\\b`, 'i')
    const match = wordRegex.exec(contextLower)

    occurrences.push({
      index: occurrences.length,
      start: entry.start,
      duration: entry.duration,
      contextText,
      wordStart: match?.index ?? 0,
      wordEnd: (match?.index ?? 0) + word.length,
    })
  }

  return occurrences
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
