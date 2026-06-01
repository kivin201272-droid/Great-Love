import { useI18n, RichText } from '@/lib/i18n'

function About() {
  const { t } = useI18n()
  const a = t.about

  return (
    <section id="about" className="relative py-24 lg:py-36 bg-[#F5F1EA] texture-paper overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section header */}
        <div className="grid grid-cols-12 gap-6 mb-20">
          <div className="col-span-12 lg:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-[11px] tracking-[0.4em] text-[#B8893E]">{a.kicker}</span>
              <span className="w-12 h-px bg-[#B8893E]" />
            </div>
            <h2 className="font-display text-5xl lg:text-7xl text-[#2B1F18] leading-[1.05]">
              {a.title1}<span className="italic text-[#B8893E]">{a.titleAccent1}</span><br />
              {a.title2}<span className="italic text-[#B8893E]">{a.titleAccent2}</span>
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6 lg:pt-8">
            <p className="text-lg lg:text-xl leading-relaxed text-[#3E2E22] mb-6">
              <RichText html={a.lead} />
            </p>
            <p className="text-base leading-relaxed text-[#8B7F73]">
              {a.body}
            </p>
          </div>
        </div>

        {/* Image + side content */}
        <div className="grid grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="col-span-12 lg:col-span-7 relative">
            <div className="relative aspect-[4/5] lg:aspect-[5/6] overflow-hidden">
              <img
                src="https://static.lumi.new/78/78c737f412a83d70bf908070825546f7.png"
                alt="Cabinet detail"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-6 left-6 px-3 py-1.5 bg-[#F5F1EA]/90 backdrop-blur-sm">
                <span className="font-mono text-[10px] tracking-[0.3em] text-[#2B1F18]">{a.figLabel}</span>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 hidden lg:block bg-[#2B1F18] text-[#F5F1EA] p-8 max-w-xs">
              <span className="font-mono text-[10px] tracking-[0.3em] text-[#D4A862] block mb-3">{a.noteLabel}</span>
              <p className="font-display italic text-lg leading-snug">
                <RichText html={a.quote} />
              </p>
              <span className="block mt-4 font-mono text-[11px] text-[#E8DFD3]/60">{a.author}</span>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <div className="space-y-10">
              {a.pillars.map((item: any) => (
                <div key={item.num} className="border-t border-[#2B1F18]/15 pt-5">
                  <div className="flex items-baseline gap-4 mb-2">
                    <span className="font-mono text-xs text-[#B8893E]">{item.num}</span>
                    <h3 className="font-display text-xl text-[#2B1F18]">{item.title}</h3>
                  </div>
                  <p className="text-sm text-[#8B7F73] leading-relaxed pl-9">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-32 pt-10 border-t border-[#2B1F18]/15 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-8 flex-wrap">
            {a.certs.map((c: string) => (
              <span key={c} className="font-mono text-xs tracking-wider text-[#8B7F73] flex items-center gap-2">
                <span className="w-1 h-1 bg-[#B8893E] rounded-full" />
                {c}
              </span>
            ))}
          </div>
          <span className="font-display italic text-[#2B1F18]">{a.mastery}</span>
        </div>
      </div>
    </section>
  )
}

export default About
