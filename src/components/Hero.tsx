'use client'

import { useLang } from '@/contexts/LanguageContext'
import { content, t } from '@/data/content'

export default function Hero() {
  const { lang } = useLang()
  const h = content.hero

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-14">
      <div className="max-w-6xl mx-auto w-full flex flex-col-reverse md:flex-row items-center gap-12">
        <div className="flex-1">
          <p className="font-mono text-[#58a6ff] text-sm mb-3">
            {t(h.greeting, lang)}
          </p>
          <h1 className="text-5xl sm:text-7xl font-bold text-[#e6edf3] leading-tight mb-4">
            {h.name}
          </h1>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#8b949e] mb-6">
            {t(h.role, lang)}
          </h2>
          <p className="font-mono text-[#8b949e] text-base max-w-xl mb-10 leading-7">
            <span className="text-[#58a6ff]">//</span> {t(h.tagline, lang)}
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() =>
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="px-6 py-3 bg-[#58a6ff] text-[#0d1117] font-semibold rounded text-sm hover:bg-[#79beff] transition-colors"
            >
              {t(h.cta, lang)}
            </button>
            <button
              onClick={() =>
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="px-6 py-3 border border-[#58a6ff] text-[#58a6ff] font-semibold rounded text-sm hover:bg-[#58a6ff]/10 transition-colors"
            >
              {t(h.contactBtn, lang)}
            </button>
            <a
              href={lang === 'en'
                ? 'https://docs.google.com/document/d/1rq8JUldEYH37GLgC5NzMkAMWMTv5KJlL/edit'
                : '/resume_eunyoung_kim_kr.pdf'}
              target={lang === 'en' ? '_blank' : undefined}
              rel={lang === 'en' ? 'noopener noreferrer' : undefined}
              download={lang === 'ko' ? true : undefined}
              className="flex items-center gap-2 px-6 py-3 border border-[#30363d] text-[#8b949e] font-semibold rounded text-sm hover:border-[#58a6ff]/50 hover:text-[#58a6ff] transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              {lang === 'en' ? 'Resume' : '이력서'}
            </a>
          </div>
        </div>
        <div className="shrink-0">
          <img
            src="/eunyoung_2.JPG"
            alt="Eunyoung Kim"
            className="w-48 h-48 sm:w-64 sm:h-64 rounded-full object-cover object-[50%_30%] border-2 border-[#30363d] shadow-xl"
          />
        </div>
      </div>
    </section>
  )
}
