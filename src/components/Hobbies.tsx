'use client'

import { useLang } from '@/contexts/LanguageContext'
import { content, t } from '@/data/content'
import { SectionHeading } from './About'
import { useFadeIn } from '@/hooks/useFadeIn'

export default function Hobbies() {
  const { lang } = useLang()
  const h = content.hobbies
  const { ref, visible } = useFadeIn()

  return (
    <section ref={ref} id="hobbies" className={`py-24 px-6 bg-[#161b22]/40 fade-in ${visible ? 'visible' : ''}`}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="06" title={t(h.title, lang)} />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {h.items.map((item) => (
            <div
              key={item.name.en}
              className="bg-[#161b22] border border-[#30363d] rounded-lg p-5 hover:border-[#58a6ff]/40 transition-colors flex flex-col gap-3"
            >
              {('image' in item) && (item as { image?: string }).image && (
                <img
                  src={(item as { image: string }).image}
                  alt={item.name.en}
                  className="w-full h-40 object-cover rounded-md"
                />
              )}
              <div className="text-3xl">{item.emoji}</div>
              <h3 className="text-[#e6edf3] font-semibold">
                {t(item.name, lang)}
              </h3>
              <p className="text-[#8b949e] text-sm leading-6 flex-1">
                {t(item.description, lang)}
              </p>
              {('link' in item) && (item as { link?: string }).link && (
                <a
                  href={(item as { link: string }).link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-mono text-[#58a6ff] hover:text-white transition-colors w-fit"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  @Silverstelle
                </a>
              )}
              {('images' in item) && (item as { images?: string[] }).images?.length && (
                <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
                  {(item as { images: string[] }).images.map((src, i) => (
                    <img key={i} src={src} alt="" className="w-24 h-24 object-cover rounded-md shrink-0" />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
