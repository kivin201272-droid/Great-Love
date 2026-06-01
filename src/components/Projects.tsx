import { useI18n } from '@/lib/i18n'

const META = [
  { img: 'https://static.lumi.new/8d/8dbc9d460146b6c59a8e197180734d51.png', span: 'col-span-12 lg:col-span-8', h: 'aspect-[16/10]' },
  { img: 'https://static.lumi.new/a9/a9232ceefbe1f3251c92d389bb259bb1.png', span: 'col-span-12 lg:col-span-4', h: 'aspect-[4/5]' },
  { img: 'https://static.lumi.new/60/6033c3e44e9c6c1625b97e23e83275fb.png', span: 'col-span-12 lg:col-span-5', h: 'aspect-[4/5]' },
  { img: 'https://static.lumi.new/d9/d92e96e1378b96e68475e91c1e871a46.png', span: 'col-span-12 lg:col-span-7', h: 'aspect-[16/10]' },
  { img: 'https://static.lumi.new/11/11a889808af95d1c584d7bcf4431bdb9.png', span: 'col-span-12 lg:col-span-12', h: 'aspect-[16/8]' },
]

function Projects() {
  const { t } = useI18n()
  const p = t.projects
  const items = (p.list as any[]).map((it, i) => ({ ...it, ...META[i] }))

  return (
    <section id="projects" className="relative py-24 lg:py-36 bg-[#F5F1EA] texture-paper overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 lg:mb-24 grid grid-cols-12 gap-6 items-end">
          <div className="col-span-12 lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-[11px] tracking-[0.4em] text-[#B8893E]">{p.kicker}</span>
              <span className="w-12 h-px bg-[#B8893E]" />
            </div>
            <h2 className="font-display text-5xl lg:text-8xl text-[#2B1F18] leading-[0.95]">
              {p.title1}<span className="italic text-[#B8893E]">{p.titleItalic}</span>
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9 flex items-center justify-between">
            <p className="text-[#8B7F73] text-sm leading-relaxed max-w-xs">
              {p.lead}
            </p>
            <span className="font-display text-5xl text-[#B8893E]/30">{p.year}</span>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-12 gap-4 lg:gap-6">
          {items.map(it => (
            <article key={it.no} className={`group relative ${it.span}`}>
              <div className={`relative overflow-hidden ${it.h}`}>
                <img
                  src={it.img}
                  alt={it.title}
                  className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B1F18]/70 via-transparent to-transparent opacity-90" />
                <div className="absolute top-5 left-5 flex items-center gap-3">
                  <span className="px-2.5 py-1 bg-[#F5F1EA]/95 font-mono text-[10px] tracking-[0.3em] text-[#2B1F18]">
                    {it.no}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.3em] text-[#F5F1EA]/90">{it.cat}</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-7 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl lg:text-3xl text-[#F5F1EA] mb-1.5 leading-tight">
                      {it.title}
                    </h3>
                    <div className="flex items-center gap-3 text-[11px] text-[#E8DFD3]/80 font-mono tracking-wider">
                      <span>{it.location}</span>
                      <span className="w-1 h-1 bg-[#B8893E] rounded-full" />
                      <span>{it.year}</span>
                    </div>
                  </div>
                  <span className="w-11 h-11 rounded-full border border-[#F5F1EA]/40 flex items-center justify-center text-[#F5F1EA] transition-all group-hover:bg-[#B8893E] group-hover:border-[#B8893E] shrink-0">
                    →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 lg:mt-24 flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-[#2B1F18]/15">
          <p className="font-display italic text-2xl lg:text-3xl text-[#2B1F18]">
            {p.ending1}<span className="text-[#B8893E]">{p.endingAccent}</span>{p.ending2}
          </p>
          <button className="inline-flex items-center gap-3 px-7 py-4 bg-[#2B1F18] text-[#F5F1EA] hover:bg-[#B8893E] transition-colors text-sm tracking-wider">
            {p.cta}
            <span>→</span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default Projects
