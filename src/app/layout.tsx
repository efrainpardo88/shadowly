import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shadowly — English Shadowing Practice',
  description:
    'Practice English pronunciation through shadowing with native speakers on YouTube.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-[#0a0a14] text-white">
        {children}
      </body>
    </html>
  )
}
