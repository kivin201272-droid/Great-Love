import { useState } from 'react'
import toast from 'react-hot-toast'
import { useI18n } from '@/lib/i18n'

function Contact() {
  const { t } = useI18n()
  const c = t.contact
  const [form, setForm] = useState({ name: '', phone: '', area: '', need: '' })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.phone) {
      toast.error(c.errEmpty)
      return
    }
    toast.success(c.ok)
    setForm({ name: '', phone: '', area: '', need: '' })
  }

  return (
    <section id="contact" className="relative py-24 lg:py-36 bg-[#F5F1EA] texture-paper overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-12 gap-6 lg:gap-16 mb-16 lg:mb-24">
          {/* Left text */}
          <div className="col-span-12 lg:col-span-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-[11px] tracking-[0.4em] text-[#B8893E]">{c.kicker}</span>
              <span className="w-12 h-px bg-[#B8893E]" />
            </div>
            <h2 className="font-display text-5xl lg:text-8xl text-[#2B1F18] leading-[0.95] mb-8">
              {c.title1}<span className="italic text-[#B8893E]">{c.titleItalic}</span><br />
              {c.title2}
            </h2>
            <p className="text-lg text-[#3E2E22] leading-relaxed max-w-md mb-12">
              {c.lead}
            </p>

            {/* Contact info */}
            <div className="space-y-7">
              {c.info.map((it: any) => (
                <div key={it.l} className="border-t border-[#2B1F18]/15 pt-5 grid grid-cols-12 gap-4 items-baseline">
                  <span className="col-span-12 md:col-span-3 font-mono text-[10px] tracking-[0.3em] text-[#B8893E]">{it.en}</span>
                  <span className="col-span-12 md:col-span-9 text-[#2B1F18] text-base">
                    {it.en === 'SHOWROOM' ? (
                      <a 
                        href="https://www.google.com/maps/search/?api=1&query=5517+Fort+Hamilton+Pkwy+Brooklyn+NY+11219" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="hover:text-[#B8893E] transition-colors border-b border-transparent hover:border-[#B8893E] pb-0.5"
                      >
                        {it.v}
                      </a>
                    ) : (
                      it.v
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right form */}
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <div className="bg-[#2B1F18] text-[#F5F1EA] p-8 lg:p-12 relative">
              <div className="absolute -top-3 -left-3 w-20 h-20 border-l border-t border-[#B8893E]" />
              <div className="absolute -bottom-3 -right-3 w-20 h-20 border-r border-b border-[#B8893E]" />

              <div className="flex items-baseline justify-between mb-8">
                <h3 className="font-display text-3xl">{c.formTitle}</h3>
                <span className="font-mono text-[10px] tracking-[0.3em] text-[#D4A862]">{c.formCode}</span>
              </div>

              <form onSubmit={submit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <label className="block">
                    <span className="font-mono text-[10px] tracking-[0.3em] text-[#D4A862] block mb-2">{c.labels.name}</span>
                    <input
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-transparent border-b border-[#F5F1EA]/30 focus:border-[#B8893E] outline-none py-2 text-[#F5F1EA] placeholder-[#E8DFD3]/30"
                      placeholder={c.placeholders.name}
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[10px] tracking-[0.3em] text-[#D4A862] block mb-2">{c.labels.phone}</span>
                    <input
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-transparent border-b border-[#F5F1EA]/30 focus:border-[#B8893E] outline-none py-2 text-[#F5F1EA] placeholder-[#E8DFD3]/30"
                      placeholder={c.placeholders.phone}
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="font-mono text-[10px] tracking-[0.3em] text-[#D4A862] block mb-2">{c.labels.area}</span>
                  <input
                    value={form.area}
                    onChange={e => setForm({ ...form, area: e.target.value })}
                    className="w-full bg-transparent border-b border-[#F5F1EA]/30 focus:border-[#B8893E] outline-none py-2 text-[#F5F1EA] placeholder-[#E8DFD3]/30"
                    placeholder={c.placeholders.area}
                  />
                </label>

                <label className="block">
                  <span className="font-mono text-[10px] tracking-[0.3em] text-[#D4A862] block mb-2">{c.labels.need}</span>
                  <textarea
                    value={form.need}
                    onChange={e => setForm({ ...form, need: e.target.value })}
                    rows={4}
                    className="w-full bg-transparent border-b border-[#F5F1EA]/30 focus:border-[#B8893E] outline-none py-2 text-[#F5F1EA] placeholder-[#E8DFD3]/30 resize-none"
                    placeholder={c.placeholders.need}
                  />
                </label>

                <div className="pt-6 flex items-center justify-between gap-4">
                  <span className="font-mono text-[10px] text-[#E8DFD3]/50 max-w-[60%]">
                    {c.consent}
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#B8893E] text-[#2B1F18] hover:bg-[#D4A862] transition-colors text-sm tracking-wider font-medium"
                  >
                    {c.submit}
                    <span>→</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Google Map */}
        <div className="relative">
          <div className="flex items-end justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-[11px] tracking-[0.4em] text-[#B8893E]">FIND US · 07</span>
                <span className="w-12 h-px bg-[#B8893E]" />
              </div>
              <h3 className="font-display text-3xl lg:text-5xl text-[#2B1F18] leading-tight">
                {t.lang === 'zh' ? <>展厅 · <span className="italic text-[#B8893E]">坐标</span></> : <>The <span className="italic text-[#B8893E]">Showroom</span></>}
              </h3>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=5517+Fort+Hamilton+Pkwy+Brooklyn+NY+11219"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.3em] text-[#2B1F18] hover:text-[#B8893E] transition-colors border-b border-[#2B1F18]/30 hover:border-[#B8893E] pb-1"
            >
              {t.lang === 'zh' ? '在 GOOGLE 地图打开' : 'OPEN IN GOOGLE MAPS'}
              <span>↗</span>
            </a>
          </div>

          <div className="relative">
            {/* Decorative brass corners */}
            <div className="absolute -top-3 -left-3 w-16 h-16 border-l border-t border-[#B8893E] z-10 pointer-events-none" />
            <div className="absolute -bottom-3 -right-3 w-16 h-16 border-r border-b border-[#B8893E] z-10 pointer-events-none" />

            <div className="relative aspect-[21/9] w-full bg-[#2B1F18] overflow-hidden">
              <iframe
                title="Great Love Cabinetry Showroom Location"
                src="https://www.google.com/maps?q=5517+Fort+Hamilton+Pkwy+Brooklyn+NY+11219&hl=en&z=16&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(0.4) contrast(1.05)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              />
            </div>

            {/* Address strip below map */}
            <div className="mt-4 grid grid-cols-12 gap-4 items-baseline border-t border-[#2B1F18]/15 pt-4">
              <span className="col-span-12 md:col-span-2 font-mono text-[10px] tracking-[0.3em] text-[#B8893E]">COORDINATES</span>
              <span className="col-span-12 md:col-span-7 text-[#2B1F18] text-sm">
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=5517+Fort+Hamilton+Pkwy+Brooklyn+NY+11219" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-[#B8893E] transition-colors"
                >
                  5517 Fort Hamilton Pkwy, Brooklyn, NY 11219
                </a>
              </span>
              <span className="col-span-12 md:col-span-3 md:text-right font-mono text-[10px] tracking-[0.3em] text-[#8B7F73]">
                40.6360° N · 74.0017° W
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
