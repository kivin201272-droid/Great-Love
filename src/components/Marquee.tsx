import { useI18n } from '@/lib/i18n'

function Marquee() {
  const { t } = useI18n()
  const items = t.marquee as string[]
  return (
    <section className="relative bg-[#2B1F18] py-8 overflow-hidden border-t border-b border-[#B8893E]/20">
      <div className="flex marquee whitespace-nowrap">
        {[...items, ...items].map((txt, i) => (
          <span key={i} className="font-display text-3xl md:text-5xl text-[#F5F1EA] mx-8 flex items-center gap-8">
            {txt}
            <span className="text-[#B8893E] text-2xl">✦</span>
          </span>
        ))}
      </div>
    </section>
  )
}

export default Marquee
