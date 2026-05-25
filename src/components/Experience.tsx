'use client'

import { useLang } from '@/contexts/LanguageContext'
import { content, t } from '@/data/content'
import { SectionHeading } from './About'
import { useFadeIn } from '@/hooks/useFadeIn'

export default function Experience() {
  const { lang } = useLang()
  const e = content.experience
  const { ref, visible } = useFadeIn()

  return (
    <section ref={ref} id="experience" className={`py-24 px-6 bg-[#161b22]/40 fade-in ${visible ? 'visible' : ''}`}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="04" title={t(e.title, lang)} />
        <div className="mt-10 flex flex-col gap-6">
          {e.items.map((item, i) => (
            <div
              key={i}
              className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 hover:border-[#58a6ff]/40 transition-colors"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-[#e6edf3] font-semibold text-lg">
                      {typeof item.company === 'string' ? item.company : t(item.company, lang)}
                    </h3>
                    {'type' in item && item.type === 'research' && (
                      <span className="text-xs font-mono px-2 py-0.5 rounded-full border border-[#bc8cff]/40 text-[#bc8cff]">
                        Research
                      </span>
                    )}
                  </div>
                  <p className="text-[#58a6ff] font-mono text-sm mt-0.5">
                    {t(item.role, lang)}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-mono text-[#8b949e] text-sm">{t(item.period, lang)}</p>
                  <p className="font-mono text-[#8b949e] text-xs mt-1">
                    {t(item.location, lang)}
                  </p>
                </div>
              </div>
              {'summary' in item && (item as { summary?: { en: string; ko: string } }).summary && (
                <p className="text-[#e6edf3]/80 text-sm leading-6 mb-4 border-l-2 border-[#58a6ff]/40 pl-3 italic">
                  {t((item as { summary: { en: string; ko: string } }).summary, lang)}
                </p>
              )}
              <ul className="flex flex-col gap-2 mb-4">
                {item.bullets[lang].map((bullet, j) => (
                  <li key={j} className="flex gap-3 text-sm text-[#8b949e] leading-6">
                    <span className="text-[#58a6ff] font-mono shrink-0 mt-0.5">▸</span>
                    {bullet}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {item.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono text-[#8b949e] bg-[#0d1117] border border-[#30363d] rounded px-2 py-0.5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
