'use client'

import { useState } from 'react'
import { useLang } from '@/contexts/LanguageContext'
import { content, t } from '@/data/content'
import { SectionHeading } from './About'
import { useFadeIn } from '@/hooks/useFadeIn'

export default function CoverLetter() {
  const { lang } = useLang()
  const cl = content.coverletter
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const { ref, visible } = useFadeIn()

  return (
    <section ref={ref} id="coverletter" className={`py-24 px-6 fade-in ${visible ? 'visible' : ''}`}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="07" title={t(cl.title, lang)} />
        <div className="mt-10 flex flex-col gap-2">
          {cl.items.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={i}
                className="border border-[#30363d] rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-[#161b22]/60 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[#58a6ff] text-xs shrink-0">
                      {String(i + 1).padStart(2, '0')}.
                    </span>
                    <span className="text-[#e6edf3] font-semibold text-sm">
                      {t(item.q, lang)}
                    </span>
                  </span>
                  <svg
                    className={`w-4 h-4 text-[#8b949e] shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-2 bg-[#161b22]/40">
                    <p className="text-[#8b949e] text-sm leading-7 whitespace-pre-line pl-7">
                      {t(item.a, lang)}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
