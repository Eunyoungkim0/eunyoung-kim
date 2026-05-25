'use client'

import { useFadeIn } from '@/hooks/useFadeIn'

export default function GitHubActivity() {
  const { ref, visible } = useFadeIn()

  return (
    <section ref={ref} className={`py-16 px-6 fade-in ${visible ? 'visible' : ''}`}>
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-[#8b949e] text-xs mb-4 text-center">
          <span className="text-[#58a6ff]">@</span>Eunyoungkim0 · GitHub Contributions
        </p>
        <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5 overflow-x-auto">
          <img
            src="https://ghchart.rshah.org/58a6ff/Eunyoungkim0"
            alt="GitHub contribution chart"
            className="w-full min-w-[600px]"
          />
        </div>
      </div>
    </section>
  )
}
