'use client'

import { useLang } from '@/contexts/LanguageContext'
import { content, t } from '@/data/content'
import { SectionHeading } from './About'

export default function Hobbies() {
  const { lang } = useLang()
  const h = content.hobbies

  return (
    <section id="hobbies" className="py-24 px-6 bg-[#161b22]/40">
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="06" title={t(h.title, lang)} />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {h.items.map((item) => (
            <div
              key={item.name.en}
              className="bg-[#161b22] border border-[#30363d] rounded-lg p-5 hover:border-[#58a6ff]/40 transition-colors"
            >
              <div className="text-3xl mb-3">{item.emoji}</div>
              <h3 className="text-[#e6edf3] font-semibold mb-2">
                {t(item.name, lang)}
              </h3>
              <p className="text-[#8b949e] text-sm leading-6">
                {t(item.description, lang)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
