'use client'

const TIPS = [
  {
    title: 'Listen first',
    body: 'Play the segment several times without speaking to internalize the rhythm and intonation.',
  },
  {
    title: 'Shadow simultaneously',
    body: 'Speak along with the video in real-time. Don\'t worry about perfection — focus on matching the flow.',
  },
  {
    title: 'Use short segments',
    body: 'Keep your shadowing window short (3–5 seconds). Master each chunk before moving to the next.',
  },
  {
    title: 'Record yourself',
    body: 'Recording and comparing your voice with the native speaker is the fastest way to improve.',
  },
  {
    title: 'Focus on stress & rhythm',
    body: 'English is a stress-timed language. Pay attention to which syllables are stressed, not just pronunciation.',
  },
]

export function TipsPanel() {
  return (
    <section className="bg-white/5 border border-white/10 rounded-xl p-4">
      <h2 className="text-white/40 text-xs uppercase tracking-wide mb-3">
        Tips to improve your English pronunciation
      </h2>

      <ul className="space-y-3">
        {TIPS.map((tip, i) => (
          <li key={i} className="flex gap-3">
            <span className="text-yellow-400 font-bold text-sm flex-shrink-0 mt-0.5">
              {i + 1}.
            </span>
            <div>
              <span className="text-white/80 text-sm font-medium">{tip.title}: </span>
              <span className="text-white/50 text-sm">{tip.body}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
