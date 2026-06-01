import { useI18n, RichText } from '@/lib/i18n'

function Design3D() {
  const { t } = useI18n()
  const d = t.design

  return (
    <section id="design" className="relative py-24 lg:py-36 overflow-hidden bg-[#1A130E] text-[#F5F1EA]">
      {/* Background */}
      <div className="absolute inset-0 opacity-30">
        <img
          src="https://static.lumi.new/7f/7fa0f34a165498af8013097de6b60df7.png"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A130E] via-[#1A130E]/80 to-[#1A130E]/40" />
      </div>

      {/* Grid lines decoration */}
      <div className="absolute inset-0 opacity-[0.07]" style={{
        backgroundImage: 'linear-gradient(#B8893E 1px, transparent 1px), linear-gradient(90deg, #B8893E 1px, transparent 1px)',
        backgroundSize: '80px 80px'
      }} />

      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-12 gap-6 mb-16">
          <div className="col-span-12 lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-12 h-px bg-[#B8893E]" />
              <span className="font-mono text-[11px] tracking-[0.4em] text-[#D4A862]">{d.kicker}</span>
            </div>
            <h2 className="font-display text-5xl lg:text-8xl leading-[0.95] mb-8">
              {d.title1}<span className="italic text-[#B8893E]">{d.titleAccent1}</span><br/>
              {d.title2}<span className="italic text-[#B8893E]">{d.titleAccent2}</span>{d.titleSuf}
            </h2>
            <p className="text-lg text-[#E8DFD3]/75 max-w-xl leading-relaxed">
              <RichText html={d.lead} />
            </p>
          </div>

          {/* Floating spec card */}
          <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:pt-12">
            <div className="border border-[#B8893E]/30 backdrop-blur-sm bg-[#2B1F18]/40 p-7">
              <span className="font-mono text-[10px] tracking-[0.3em] text-[#D4A862] block mb-4">{d.specsLabel}</span>
              <div className="space-y-4">
                {d.specs.map((sp: any) => (
                  <div key={sp.k} className="flex items-baseline justify-between gap-3 border-b border-[#B8893E]/15 pb-3">
                    <span className="text-sm text-[#E8DFD3]/70">{sp.k}</span>
                    <span className="font-mono text-sm text-[#F5F1EA]">{sp.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Process steps */}
        <div className="mt-20 pt-10 border-t border-[#B8893E]/20">
          <div className="flex items-baseline justify-between mb-10">
            <h3 className="font-display text-2xl lg:text-3xl">{d.processTitle}</h3>
            <span className="font-mono text-xs tracking-[0.3em] text-[#D4A862]">{d.processMeta}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-px bg-[#B8893E]/20">
            {d.steps.map((s: any, i: number) => (
              <div key={s.n} className="bg-[#1A130E] p-7 group hover:bg-[#2B1F18] transition-colors relative">
                <div className="flex items-baseline justify-between mb-6">
                  <span className="font-display text-5xl text-[#B8893E]/40 group-hover:text-[#B8893E] transition-colors">{s.n}</span>
                  {i < d.steps.length - 1 && <span className="text-[#B8893E]/40 hidden md:inline">→</span>}
                </div>
                <h4 className="font-display text-xl mb-2">{s.t}</h4>
                <p className="text-sm text-[#E8DFD3]/60 leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-4">
            <a href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }} className="inline-flex items-center gap-3 px-8 py-4 bg-[#B8893E] text-[#1A130E] hover:bg-[#D4A862] transition-colors text-sm tracking-wider font-medium">
              {d.cta}
              <span>→</span>
            </a>
            <span className="font-mono text-[11px] tracking-[0.3em] text-[#D4A862]/60">{d.ctaMeta}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Design3D
