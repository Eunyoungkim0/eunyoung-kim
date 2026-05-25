'use client'

import { createContext, useContext, useState } from 'react'

type Lang = 'en' | 'ko'

interface LanguageContextValue {
  lang: Lang
  toggle: () => void
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  toggle: () => {},
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window !== 'undefined') {
      return navigator.language.startsWith('ko') ? 'ko' : 'en'
    }
    return 'en'
  })
  const toggle = () => setLang((prev) => (prev === 'en' ? 'ko' : 'en'))
  return (
    <LanguageContext.Provider value={{ lang, toggle }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}
