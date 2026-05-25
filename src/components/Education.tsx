'use client'

import { useLang } from '@/contexts/LanguageContext'
import { content, t } from '@/data/content'
import { SectionHeading } from './About'
import { useFadeIn } from '@/hooks/useFadeIn'

export default function Education() {
  const { lang } = useLang()
  const e = content.education
  const c = content.certifications
  const { ref, visible } = useFadeIn()

  return (
    <section ref={ref} id="education" className={`py-24 px-6 fade-in ${visible ? 'visible' : ''}`}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="05" title={t(e.title, lang)} />
        <div className="mt-10 flex flex-col gap-6">
          {e.items.map((item, i) => (
            <div
              key={i}
              className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 hover:border-[#58a6ff]/40 transition-colors"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="text-[#e6edf3] font-semibold text-lg">
                    {t(item.school, lang)}
                  </h3>
                  <p className="text-[#58a6ff] font-mono text-sm mt-0.5">
                    {t(item.degree, lang)}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-mono text-[#8b949e] text-sm">{item.period}</p>
                  <p className="font-mono text-[#7ee787] text-xs mt-1">GPA {item.gpa}</p>
                </div>
              </div>
              <p className="text-[#8b949e] text-sm leading-6 whitespace-pre-line break-words">{t(item.notes, lang)}</p>
            </div>
          ))}

          {lang === 'ko' && (
            <div>
              <p className="font-mono text-[#58a6ff] text-xs mb-3 mt-2">&gt; {c.title}</p>
              <div className="flex flex-col gap-3">
                {c.items.map((cert, i) => (
                  <div
                    key={i}
                    className="bg-[#161b22] border border-[#30363d] rounded-lg px-6 py-4 flex items-center justify-between hover:border-[#7ee787]/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[#7ee787] font-mono text-lg">✓</span>
                      <div>
                        <p className="text-[#e6edf3] font-semibold text-sm">{cert.name}</p>
                        <p className="text-[#8b949e] font-mono text-xs mt-0.5">{cert.issuer}</p>
                      </div>
                    </div>
                    <p className="font-mono text-[#8b949e] text-xs shrink-0">{cert.date}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
