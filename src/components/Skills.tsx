'use client'

import { useLang } from '@/contexts/LanguageContext'
import { content, t } from '@/data/content'
import { SectionHeading } from './About'

export default function Skills() {
  const { lang } = useLang()
  const s = content.skills

  return (
    <section id="skills" className="py-24 px-6 bg-[#161b22]/40">
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="02" title={t(s.title, lang)} />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {s.categories.map((cat) => (
            <div
              key={cat.name.en}
              className="bg-[#161b22] border border-[#30363d] rounded-lg p-5 hover:border-[#58a6ff]/40 transition-colors"
            >
              <p className="font-mono text-[#58a6ff] text-xs mb-4">
                &gt; {t(cat.name, lang)}
              </p>
              <ul className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="text-xs text-[#e6edf3] bg-[#0d1117] border border-[#30363d] rounded px-2.5 py-1 font-mono"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
