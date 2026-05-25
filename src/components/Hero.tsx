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
          <p className="font-mono text-[#58a6ff] text-sm mb-4">
            {t(h.greeting, lang)}
          </p>
          <h1 className="text-5xl sm:text-7xl font-bold text-[#e6edf3] leading-tight mb-4">
            {h.name}
          </h1>
          <p className="text-sm sm:text-lg font-mono text-[#8b949e] mb-6 break-words">
            {t(h.role, lang)}
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {h.keywords.map((kw) => (
              <span
                key={kw.en}
                className="font-mono text-xs px-3 py-1.5 rounded-full border border-[#58a6ff]/40 text-[#58a6ff] bg-[#58a6ff]/5"
              >
                {t(kw, lang)}
              </span>
            ))}
          </div>
          <p className="font-mono text-[#8b949e] text-sm max-w-xl mb-10 leading-7">
            <span className="text-[#58a6ff]">//</span> {t(h.tagline, lang)}
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() =>
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="px-6 py-3 bg-[#58a6ff] text-[#0d1117] font-semibold rounded text-sm hover:bg-[#79beff] transition-colors"
            >
              {t(h.cta, lang)} →
            </button>
            <a
              href={lang === 'en'
                ? 'https://docs.google.com/document/d/1rq8JUldEYH37GLgC5NzMkAMWMTv5KJlL/edit'
                : '/resume_eunyoung_kim_kr.pdf'}
              target={lang === 'en' ? '_blank' : undefined}
              rel={lang === 'en' ? 'noopener noreferrer' : undefined}
              download={lang === 'ko' ? true : undefined}
              className="flex items-center gap-2 px-6 py-3 border border-[#58a6ff] text-[#58a6ff] font-semibold rounded text-sm hover:bg-[#58a6ff]/10 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              {lang === 'en' ? 'Resume' : '이력서'}
            </a>
            <a
              href={content.contact.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 border border-[#30363d] text-[#8b949e] font-semibold rounded text-sm hover:border-[#58a6ff]/50 hover:text-[#58a6ff] transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              GitHub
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
