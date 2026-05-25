'use client'

import { useState } from 'react'
import { useLang } from '@/contexts/LanguageContext'
import { content, t } from '@/data/content'
import { SectionHeading } from './About'
import { useFadeIn } from '@/hooks/useFadeIn'

type Filter = 'all' | 'personal' | 'school'

function getName(item: (typeof content.projects.items)[number], lang: 'en' | 'ko'): string {
  if (typeof item.name === 'string') return item.name
  return t(item.name as { en: string; ko: string }, lang)
}

export default function Projects() {
  const { lang } = useLang()
  const p = content.projects
  const [filter, setFilter] = useState<Filter>('all')
  const [videoModal, setVideoModal] = useState<string | null>(null)
  const { ref: sectionRef, visible: sectionVisible } = useFadeIn()

  const filters: { key: Filter; label: { en: string; ko: string } }[] = [
    { key: 'all', label: p.filterAll },
    { key: 'personal', label: p.filterPersonal },
    { key: 'school', label: p.filterSchool },
  ]

  const visible = p.items.filter(
    (item) => filter === 'all' || item.type === filter
  )

  return (
    <section ref={sectionRef} id="projects" className={`py-24 px-6 fade-in ${sectionVisible ? 'visible' : ''}`}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="03" title={t(p.title, lang)} />

        {/* Filter tabs */}
        <div className="mt-8 flex gap-2">
          {filters.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`font-mono text-xs px-4 py-1.5 rounded border transition-all ${
                filter === key
                  ? 'border-[#58a6ff] text-[#58a6ff] bg-[#58a6ff]/10'
                  : 'border-[#30363d] text-[#8b949e] hover:border-[#58a6ff]/50'
              }`}
            >
              {t(label, lang)}
            </button>
          ))}
        </div>

        <div className="mt-6 grid sm:grid-cols-2 gap-5">
          {visible.map((item, i) => {
            const name = getName(item, lang)
            const course = 'course' in item ? t(item.course as { en: string; ko: string }, lang) : null
            const period = 'period' in item ? t(item.period as { en: string; ko: string }, lang) : null

            return (
              <div
                key={i}
                className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 flex flex-col gap-4 hover:border-[#58a6ff]/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`text-xs font-mono px-2 py-0.5 rounded-full border ${
                          item.type === 'school'
                            ? 'border-[#7ee787]/40 text-[#7ee787]'
                            : 'border-[#58a6ff]/40 text-[#58a6ff]'
                        }`}
                      >
                        {item.type === 'school' ? t(p.filterSchool, lang) : t(p.filterPersonal, lang)}
                      </span>
                      {'team' in item && item.team && (
                        <span className="text-xs font-mono px-2 py-0.5 rounded-full border border-[#bc8cff]/40 text-[#bc8cff]">
                          {t(p.teamLabel, lang)}
                        </span>
                      )}
                    </div>
                    <h3 className="text-[#e6edf3] font-semibold text-base">{name}</h3>
                    {course && (
                      <p className="text-[#8b949e] font-mono text-xs mt-0.5">{course}</p>
                    )}
                    {period && (
                      <p className="text-[#8b949e] font-mono text-xs mt-0.5">{period}</p>
                    )}
                  </div>
                  {/* folder icon */}
                  <svg className="w-8 h-8 text-[#58a6ff] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v8.25" />
                  </svg>
                </div>

                <p className="text-[#8b949e] text-sm leading-6 flex-1 whitespace-pre-line break-words">
                  {t(item.description, lang)}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {item.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono text-[#8b949e] bg-[#0d1117] border border-[#30363d] rounded px-2 py-0.5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 pt-1">
                  {item.video && (
                    <button
                      onClick={() => setVideoModal(item.video)}
                      className="flex items-center gap-1.5 text-xs font-mono text-[#58a6ff] hover:text-white transition-colors"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 6.82v10.36c0 .79.87 1.27 1.54.84l8.14-5.18a1 1 0 000-1.69L9.54 5.98A.998.998 0 008 6.82z" />
                      </svg>
                      Demo
                    </button>
                  )}
                  {item.demo && (
                    <a
                      href={item.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-mono text-[#58a6ff] hover:text-white transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      Live
                    </a>
                  )}
                  {('docs' in item) && (item as { docs?: string }).docs && (
                    <a
                      href={(item as { docs: string }).docs}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-mono text-[#8b949e] hover:text-[#58a6ff] transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Docs
                    </a>
                  )}
                  {item.github && (
                    <a
                      href={item.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-mono text-[#8b949e] hover:text-[#58a6ff] transition-colors"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Video modal */}
      {videoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setVideoModal(null)}
        >
          <div
            className="relative w-full max-w-3xl aspect-video bg-black rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setVideoModal(null)}
              className="absolute top-3 right-3 z-10 text-white bg-black/60 rounded-full w-8 h-8 flex items-center justify-center hover:bg-black/90 transition-colors"
            >
              ✕
            </button>
            <iframe
              src={videoModal}
              className="w-full h-full"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  )
}
