'use client'

import { useLang } from '@/contexts/LanguageContext'
import { content, t } from '@/data/content'
import { useFadeIn } from '@/hooks/useFadeIn'

export default function About() {
  const { lang } = useLang()
  const a = content.about
  const { ref, visible } = useFadeIn()

  return (
    <section ref={ref} id="about" className={`py-24 px-6 fade-in ${visible ? 'visible' : ''}`}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="01" title={t(a.title, lang)} />
        <div className="mt-10 grid md:grid-cols-2 gap-12 items-start">
          <div className="flex flex-col gap-6">
            <p className="text-[#8b949e] leading-8 whitespace-pre-line text-base break-words">
              {t(a.bio, lang)}
            </p>
            <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1">
              {a.graduationPhotos.map((photo, i) => (
                <div key={i} className="shrink-0">
                  <img
                    src={photo.src}
                    alt={photo.caption.en}
                    className="w-40 h-40 object-cover rounded-lg border border-[#30363d]"
                  />
                  <p className="font-mono text-[#8b949e] text-xs mt-1.5 max-w-[10rem]">
                    {t(photo.caption, lang)}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 font-mono text-sm overflow-hidden">
            <p className="text-[#58a6ff] mb-1">$ whoami</p>
            <p className="text-[#7ee787]">eunyoung-kim</p>
            <p className="text-[#58a6ff] mt-4 mb-1">$ location</p>
            <p className="text-[#e6edf3]">Seoul, KR</p>
            <p className="text-[#58a6ff] mt-4 mb-1">$ status</p>
            <p className="text-[#7ee787]">
              {lang === 'en' ? 'Open to opportunities ✓' : '기회 열려있음 ✓'}
            </p>
            {lang === 'en' && (
              <>
                <p className="text-[#58a6ff] mt-4 mb-1">$ work_auth</p>
                <p className="text-[#e6edf3] break-words">Authorized to work in the U.S. without sponsorship</p>
              </>
            )}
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
