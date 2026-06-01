import { useState } from 'react'
import { useI18n } from '@/lib/i18n'

const IMAGES = [
  'https://static.lumi.new/d9/d92e96e1378b96e68475e91c1e871a46.png',
  'https://static.lumi.new/a9/a9232ceefbe1f3251c92d389bb259bb1.png',
  'https://static.lumi.new/60/6033c3e44e9c6c1625b97e23e83275fb.png',
  'https://static.lumi.new/11/11a889808af95d1c584d7bcf4431bdb9.png',
]

function Services() {
  const { t } = useI18n()
  const s = t.services
  const list = (s.list as any[]).map((it, i) => ({ ...it, img: IMAGES[i] }))

  const [active, setActive] = useState(0)
  const cur = list[active]

  return (
    <section id="services" className="relative py-24 lg:py-36 bg-[#2B1F18] text-[#F5F1EA] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-12 h-px bg-[#B8893E]" />
              <span className="font-mono text-[11px] tracking-[0.4em] text-[#D4A862]">{s.kicker}</span>
            </div>
            <h2 className="font-display text-5xl lg:text-7xl leading-[1.05]">
              <span className="italic font-light">{s.titlePre}</span> {s.titleSuf} <br />
              {s.titleLine2}
            </h2>
          </div>
          <p className="max-w-md text-[#E8DFD3]/70 text-base leading-relaxed">
            {s.lead}
          </p>
        </div>

        {/* Tabs + Display */}
        <div className="grid grid-cols-12 gap-6 lg:gap-12 items-start">
          {/* Service list */}
          <div className="col-span-12 lg:col-span-5 order-2 lg:order-1">
            {list.map((sv, i) => (
              <button
                key={sv.num}
                onClick={() => setActive(i)}
                className={`w-full text-left border-t border-[#F5F1EA]/15 py-7 px-2 transition-all group ${
                  active === i ? 'opacity-100' : 'opacity-50 hover:opacity-80'
                }`}
              >
                <div className="flex items-baseline gap-6">
                  <span className={`font-mono text-xs ${active === i ? 'text-[#B8893E]' : 'text-[#E8DFD3]/50'}`}>
                    {sv.num}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className={`font-display text-2xl lg:text-3xl ${active === i ? 'text-[#F5F1EA]' : 'text-[#E8DFD3]/80'}`}>
                        {sv.title}
                      </h3>
                      <span className={`text-xl transition-transform ${active === i ? 'translate-x-2 text-[#B8893E]' : 'text-[#E8DFD3]/40'}`}>→</span>
                    </div>
                    <span className="font-mono text-xs tracking-[0.3em] text-[#D4A862]/60">{sv.en}</span>
                    {active === i && (
                      <p className="mt-4 text-sm text-[#E8DFD3]/75 leading-relaxed pr-4">{sv.desc}</p>
                    )}
                  </div>
                </div>
              </button>
            ))}
            <div className="border-t border-[#F5F1EA]/15" />
          </div>

          {/* Image panel */}
          <div className="col-span-12 lg:col-span-7 order-1 lg:order-2 lg:sticky lg:top-24">
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                key={cur.img}
                src={cur.img}
                alt={cur.title}
                className="w-full h-full object-cover transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B1F18]/40 to-transparent" />
              <div className="absolute top-6 left-6 px-3 py-1.5 bg-[#2B1F18]/80 backdrop-blur-sm">
                <span className="font-mono text-[10px] tracking-[0.3em] text-[#D4A862]">{cur.num} / 04</span>
              </div>
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.3em] text-[#D4A862] block mb-1">{cur.en}</span>
                  <h4 className="font-display text-3xl lg:text-4xl">{cur.title}</h4>
                </div>
              </div>
            </div>
            {/* Items list */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 mt-6 pl-1">
              {cur.items.map((item: string, i: number) => (
                <div key={i} className="flex items-center gap-3 py-2 border-b border-[#F5F1EA]/10">
                  <span className="font-mono text-[10px] text-[#B8893E]">+ {String(i + 1).padStart(2, '0')}</span>
                  <span className="text-sm text-[#E8DFD3]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
