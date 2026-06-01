import { useI18n, RichText } from '@/lib/i18n'

function Hero() {
  const { t } = useI18n()
  const h = t.hero

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-[#2B1F18]">
      {/* Background image */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 kenburns bg-cover bg-center"
          style={{ backgroundImage: `url('https://static.lumi.new/8d/8dbc9d460146b6c59a8e197180734d51.png')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B1F18]/40 via-[#2B1F18]/20 to-[#2B1F18]/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2B1F18]/60 via-transparent to-transparent" />
      </div>

      {/* Top frame indicators */}
      <div className="absolute top-24 left-6 lg:left-12 z-10 flex items-center gap-3 rise" style={{ animationDelay: '0.2s' }}>
        <span className="w-8 h-px bg-[#B8893E]" />
        <span className="font-mono text-[11px] tracking-[0.4em] text-[#D4A862]">{h.kicker}</span>
      </div>

      <div className="absolute top-24 right-6 lg:right-12 z-10 hidden md:flex items-center gap-3 rise" style={{ animationDelay: '0.3s' }}>
        <span className="font-mono text-[11px] tracking-[0.4em] text-[#D4A862]">{h.location}</span>
        <span className="w-8 h-px bg-[#B8893E]" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col justify-end pb-20 pt-32">
        <div className="max-w-4xl">
          <p className="font-mono text-xs tracking-[0.4em] text-[#D4A862] mb-6 rise" style={{ animationDelay: '0.4s' }}>
            {h.eyebrow}
          </p>
          <h1 className="font-display text-[#F5F1EA] leading-[0.95] text-[14vw] sm:text-[10vw] lg:text-[8vw]">
            <span className="block rise" style={{ animationDelay: '0.5s' }}>
              {h.titleLine1Pre}<span className="italic font-light text-[#D4A862]">{h.titleLine1Italic}</span>
            </span>
            <span className="block rise" style={{ animationDelay: '0.7s' }}>
              {h.titleLine2}
            </span>
          </h1>

          <div className="mt-10 flex flex-col md:flex-row md:items-end justify-between gap-8 rise" style={{ animationDelay: '0.9s' }}>
            <RichText
              html={h.desc}
              className="text-[#E8DFD3]/85 max-w-md text-base leading-relaxed block"
            />
            <div className="flex items-center gap-4">
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#F5F1EA] text-[#2B1F18] hover:bg-[#B8893E] hover:text-[#F5F1EA] transition-colors text-sm tracking-wider"
              >
                {h.ctaProjects}
                <span>→</span>
              </a>

            </div>
          </div>
        </div>

        {/* Bottom stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 pt-10 border-t border-[#F5F1EA]/15 rise" style={{ animationDelay: '1.1s' }}>
          {h.stats.map((s: any, i: number) => (
            <div key={i} className="flex items-baseline gap-3">
              <span className="font-display text-4xl lg:text-5xl text-[#F5F1EA]">{s.num}</span>
              <div className="flex flex-col">
                <span className="text-[#E8DFD3] text-sm">{s.label}</span>
                <span className="font-mono text-[10px] tracking-[0.3em] text-[#D4A862]/70">{s.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 right-6 lg:right-12 z-10 flex flex-col items-center gap-3">
        <span className="vertical-rl font-mono text-[10px] tracking-[0.4em] text-[#D4A862]">{h.scroll}</span>
        <span className="w-px h-12 bg-gradient-to-b from-[#B8893E] to-transparent animate-pulse" />
      </div>
    </section>
  )
}

export default Hero
