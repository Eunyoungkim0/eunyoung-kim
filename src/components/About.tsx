'use client'

import { useLang } from '@/contexts/LanguageContext'
import { content, t } from '@/data/content'

export default function About() {
  const { lang } = useLang()
  const a = content.about

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="01" title={t(a.title, lang)} />
        <div className="mt-10 grid md:grid-cols-2 gap-12 items-start">
          <p className="text-[#8b949e] leading-8 whitespace-pre-line text-base">
            {t(a.bio, lang)}
          </p>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 font-mono text-sm">
            <p className="text-[#58a6ff] mb-1">$ whoami</p>
            <p className="text-[#7ee787]">eunyoung-kim</p>
            <p className="text-[#58a6ff] mt-4 mb-1">$ location</p>
            <p className="text-[#e6edf3]">Seoul, KR / Open to US</p>
            <p className="text-[#58a6ff] mt-4 mb-1">$ status</p>
            <p className="text-[#7ee787]">
              {lang === 'en' ? 'Open to opportunities ✓' : '기회 열려있음 ✓'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-mono text-[#58a6ff] text-sm">{label}.</span>
      <h2 className="text-2xl font-bold text-[#e6edf3]">{title}</h2>
      <div className="flex-1 h-px bg-[#30363d]" />
    </div>
  )
}
