import { useI18n } from '@/lib/i18n'

function Footer() {
  const { t } = useI18n()
  const f = t.footer

  return (
    <footer className="relative bg-[#2B1F18] text-[#F5F1EA] pt-20 pb-8 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Big wordmark */}
        <div className="border-b border-[#F5F1EA]/15 pb-12 mb-12">
          <h2 className="font-display text-[18vw] lg:text-[14vw] leading-none text-[#F5F1EA] tracking-tighter">
            Great <span className="italic text-[#B8893E]">Love</span>
          </h2>
        </div>

        <div className="grid grid-cols-12 gap-6 lg:gap-12 mb-16">
          <div className="col-span-12 md:col-span-5">
            <p className="font-display italic text-2xl text-[#E8DFD3] leading-relaxed mb-6">
              {f.quote}
            </p>
            <div className="flex items-center gap-3 text-[#D4A862]">
              <span className="w-8 h-px bg-[#B8893E]" />
              <span className="font-mono text-[11px] tracking-[0.4em]">{f.since}</span>
            </div>
          </div>

          <div className="col-span-6 md:col-span-2 md:col-start-7">
            <span className="font-mono text-[10px] tracking-[0.3em] text-[#D4A862] block mb-4">{f.navTitle}</span>
            <ul className="space-y-2.5 text-sm">
              {f.navItems.map((i: string) => (
                <li key={i}><a href="#" className="text-[#E8DFD3]/70 hover:text-[#B8893E] transition-colors">{i}</a></li>
              ))}
            </ul>
          </div>

          <div className="col-span-6 md:col-span-2">
            <span className="font-mono text-[10px] tracking-[0.3em] text-[#D4A862] block mb-4">{f.svcTitle}</span>
            <ul className="space-y-2.5 text-sm">
              {f.svcItems.map((i: string) => (
                <li key={i}><a href="#" className="text-[#E8DFD3]/70 hover:text-[#B8893E] transition-colors">{i}</a></li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 md:col-span-3">
            <span className="font-mono text-[10px] tracking-[0.3em] text-[#D4A862] block mb-4">{f.newsTitle}</span>
            <p className="text-[#E8DFD3]/60 text-sm mb-4 leading-relaxed">
              {f.newsDesc}
            </p>
            <form className="flex border-b border-[#F5F1EA]/30 focus-within:border-[#B8893E]" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="your@email.com" className="flex-1 bg-transparent outline-none py-2 text-sm text-[#F5F1EA] placeholder-[#E8DFD3]/30" />
              <button className="px-2 text-[#B8893E] hover:text-[#D4A862]">→</button>
            </form>
          </div>
        </div>

        <div className="pt-6 border-t border-[#F5F1EA]/15 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#E8DFD3]/50">
            {f.copy}
          </span>
          <div className="flex items-center gap-5">
            {['WeChat', 'RED', 'Douyin', 'Instagram'].map(s => (
              <a key={s} href="#" className="font-mono text-[10px] tracking-[0.2em] text-[#E8DFD3]/50 hover:text-[#B8893E] transition-colors">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
