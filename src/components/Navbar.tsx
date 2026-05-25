'use client'

import { useState, useEffect } from 'react'
import { useLang } from '@/contexts/LanguageContext'
import { content, t } from '@/data/content'

const sections = [
  { id: 'about', label: content.nav.about },
  { id: 'skills', label: content.nav.skills },
  { id: 'projects', label: content.nav.projects },
  { id: 'experience', label: content.nav.experience },
  { id: 'education', label: content.nav.education },
  { id: 'hobbies', label: content.nav.hobbies },
  { id: 'coverletter', label: content.nav.coverletter },
  { id: 'contact', label: content.nav.contact },
]

export default function Navbar() {
  const { lang, toggle } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0d1117]/95 backdrop-blur border-b border-[#30363d]'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-mono text-[#58a6ff] text-sm font-semibold tracking-widest hover:text-white transition-colors"
        >
          &lt;EK /&gt;
        </button>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {sections.map(({ id, label }) => (
            <li key={id}>
              <button
                onClick={() => scrollTo(id)}
                className="px-3 py-1.5 text-xs font-mono text-[#8b949e] hover:text-[#58a6ff] transition-colors rounded"
              >
                {t(label, lang)}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            className="font-mono text-xs border border-[#30363d] rounded px-2.5 py-1 text-[#8b949e] hover:border-[#58a6ff] hover:text-[#58a6ff] transition-all"
          >
            {lang === 'en' ? 'KO' : 'EN'}
          </button>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
          >
            <span className={`block w-5 h-px bg-[#8b949e] transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-5 h-px bg-[#8b949e] transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-px bg-[#8b949e] transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#161b22] border-b border-[#30363d] px-6 py-4">
          <ul className="flex flex-col gap-1">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <button
                  onClick={() => scrollTo(id)}
                  className="w-full text-left px-3 py-2 text-sm font-mono text-[#8b949e] hover:text-[#58a6ff] transition-colors"
                >
                  {t(label, lang)}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
