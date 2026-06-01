import { useEffect, useState } from 'react'
import { useI18n } from '@/lib/i18n'

function Navbar() {
  const { lang, setLang, t } = useI18n()
  const NAV_ITEMS = t.nav.items as { id: string; label: string }[]

  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const offsets = NAV_ITEMS.map(({ id }) => {
        const el = document.getElementById(id)
        if (!el) return { id, top: Infinity }
        const rect = el.getBoundingClientRect()
        return { id, top: Math.abs(rect.top - 120) }
      })
      offsets.sort((a, b) => a.top - b.top)
      setActive(offsets[0].id)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [NAV_ITEMS])

  const go = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  const LangSwitch = () => (
    <div className="inline-flex items-center font-mono text-[11px] tracking-[0.2em] gap-2">
      <button
        onClick={() => setLang('zh')}
        className={`transition-colors ${lang === 'zh' ? 'text-[#B8893E]' : 'text-[#2B1F18]/50 hover:text-[#2B1F18]'}`}
        aria-label="中文"
      >
        ZH
      </button>
      <span className="w-px h-3 bg-[#2B1F18]/25" />
      <button
        onClick={() => setLang('en')}
        className={`transition-colors ${lang === 'en' ? 'text-[#B8893E]' : 'text-[#2B1F18]/50 hover:text-[#2B1F18]'}`}
        aria-label="English"
      >
        EN
      </button>
    </div>
  )

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#F5F1EA]/95 backdrop-blur-xl border-b border-[#2B1F18]/15 shadow-[0_8px_30px_-12px_rgba(43,31,24,0.18)]'
          : 'bg-[#F5F1EA]/85 backdrop-blur-md border-b border-[#2B1F18]/8'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => go('home')} className="flex items-center gap-3 group">
          <div className="w-10 h-10 border border-[#2B1F18] flex items-center justify-center relative">
            <span className="font-display text-xl text-[#2B1F18] leading-none">G</span>
            <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#B8893E]" />
          </div>
          <div className="hidden sm:flex flex-col items-start leading-tight">
            <span className="font-display text-base tracking-wide text-[#2B1F18]">{t.nav.brand}</span>
            <span className="text-[10px] tracking-[0.3em] text-[#8B7F73] font-mono">{t.nav.tagline}</span>
          </div>
        </button>

        {/* Horizontal nav (always inline) */}
        <nav className="flex flex-row flex-nowrap items-center gap-0.5 sm:gap-1 overflow-x-auto scrollbar-none">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className={`relative whitespace-nowrap px-3 sm:px-4 lg:px-5 py-2 text-[13px] sm:text-[14px] lg:text-[15px] font-medium transition-colors ${
                active === item.id
                  ? 'text-[#B8893E]'
                  : 'text-[#2B1F18]/85 hover:text-[#B8893E]'
              }`}
            >
              <span className="relative z-10">{item.label}</span>
              {active === item.id && (
                <span className="absolute left-1/2 -translate-x-1/2 bottom-1 w-1 h-1 rounded-full bg-[#B8893E]" />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {/* Language Switch */}
          <div className="flex items-center pr-3 sm:pr-4 border-r border-[#2B1F18]/15">
            <LangSwitch />
          </div>
          <button
            onClick={() => go('contact')}
            className="hidden md:inline-flex items-center gap-2 text-[13px] tracking-wider px-5 py-2.5 bg-[#2B1F18] text-[#F5F1EA] hover:bg-[#B8893E] transition-colors"
          >
            {t.nav.cta}
            <span className="text-[10px]">→</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
