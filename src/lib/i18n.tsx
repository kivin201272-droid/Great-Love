import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

export type Lang = 'zh' | 'en'

type Dict = Record<string, any>

const DICT: Record<Lang, Dict> = {
  zh: {
    nav: {
      items: [
        { id: 'home', label: '首页' },
        { id: 'about', label: '关于我们' },
        { id: 'services', label: '服务' },
        { id: 'projects', label: '案例展示' },
        { id: 'contact', label: '联系我们' },
      ],
      brand: 'Great Love',
      tagline: 'CABINETRY · EST.2008',
      cta: '预约到店',
    },
    hero: {
      kicker: 'No. 01 — INSPIRATION',
      location: 'BROOKLYN · NY',
      eyebrow: '匠心定制 · HANDCRAFTED CABINETRY',
      titleLine1Pre: '木 · ',
      titleLine1Italic: 'Crafted',
      titleLine2: 'with Soul.',
      desc: '一间橱柜，一段生活的注脚。我们以十六载木作匠心，<br/>为每一个家庭定制属于他们的温度与尺度。',
      ctaProjects: '浏览案例',
      cta3D: '3D 设计预约',
      stats: [
        { num: '16', label: '年木作经验', sub: 'YEARS' },
        { num: '2,800+', label: '完成项目', sub: 'PROJECTS' },
        { num: '38', label: '工艺流程', sub: 'CRAFTS' },
        { num: '100%', label: '环保认证', sub: 'CERT.' },
      ],
      scroll: 'SCROLL',
    },
    marquee: ['Custom Kitchen', '整体橱柜', 'Wardrobe', '步入式衣帽间', 'Living Wall', '电视背景墙', 'Vanity', '浴室柜', '全屋定制'],
    about: {
      kicker: '02 — ABOUT US',
      title1: '一木一', titleAccent1: '心',
      title2: '一刻一', titleAccent2: '境',
      lead: '自 2008 年创立以来，<i>Great Love</i> 始终专注于为追求生活品质的家庭打造定制橱柜与整木家居。',
      body: '从一块北美黑胡桃，到一扇带着指纹温度的柜门 —— 我们坚持以德国进口设备完成精度切割，再以传统手工榫卯收边。每一件作品都经过 38 道工序，由 7 位匠人接力完成。',
      figLabel: 'FIG · 01',
      noteLabel: "CRAFTSMAN'S NOTE",
      quote: '"木头会说话，<br/>我们只是它的翻译。"',
      author: '— 主匠 / 陈志远',
      pillars: [
        { num: '01', title: '原木甄选', desc: '北美黑胡桃、欧洲白橡、缅甸柚木 — 仅选用 FAS 级以上原板。' },
        { num: '02', title: '精工榫卯', desc: '机械切割 + 手工榫接，结构稳固百年不松。' },
        { num: '03', title: '环保涂装', desc: '德国 OSMO 木油 + 法国 Blanchon 木蜡，零甲醛释放。' },
        { num: '04', title: '终身维护', desc: '十年质保 + 终身保养，每一件作品都是承诺。' },
      ],
      certs: ['ISO 9001', 'FSC 认证', 'CARB-P2', '十环标志', 'ENF级'],
      mastery: '— 16 Years of Mastery —',
    },
    services: {
      kicker: '03 — OUR SERVICES',
      titlePre: 'Bespoke',
      titleSuf: 'for Every',
      titleLine2: 'Corner of Home.',
      lead: '从 6 平米的玄关柜到 380 平米的整屋定制，我们提供四大核心定制服务，每一项都由专属设计师全程跟进。',
      list: [
        {
          num: '01', title: '整体橱柜定制', en: 'Kitchen Cabinetry',
          desc: '从厨房动线规划到 U 型/中岛/一字型方案，集成欧洲五金，承重百年。',
          items: ['空间动线设计', '台面材质选配', '内部抽屉系统', '集成嵌入式电器'],
        },
        {
          num: '02', title: '步入式衣帽间', en: 'Walk-in Wardrobe',
          desc: '私属衣帽空间从测量到上墙仅需 21 天，含智能感应与隐藏式收纳。',
          items: ['一对一空间测绘', '智能LED感应', '隐藏式抽屉', '皮革分隔系统'],
        },
        {
          num: '03', title: '客厅整木墙', en: 'Living Room Wall',
          desc: '电视背景墙与展示柜一体化设计，木材与石材跨界拼接，视觉延伸至天花。',
          items: ['整墙比例设计', '影音线材整合', '展示陈列规划', '隐藏储物空间'],
        },
        {
          num: '04', title: '浴室柜与卫浴', en: 'Bath & Vanity',
          desc: '防潮基材 + 不锈钢内胆，浴室柜亦可十年如新。',
          items: ['全防水基材', 'IP65 集成灯', '黄铜五金件', '岩板/大理石台面'],
        },
      ],
    },
    projects: {
      kicker: '04 — SELECTED WORKS',
      title1: '案例 ', titleItalic: '展示',
      lead: '精选近年完成的居住空间作品，每一件都是与业主共同书写的居住诗。',
      year: '2024',
      cta: '浏览完整作品集',
      ending1: '还有 ',
      endingAccent: '2,800+',
      ending2: ' 个故事，正在书写中。',
      list: [
        { no: '001', title: '观山墅 · 主厨房', cat: 'KITCHEN', year: '2024', location: '深圳 · 大梅沙' },
        { no: '002', title: '云栖里 · 主卧衣帽间', cat: 'WARDROBE', year: '2024', location: '广州 · 珠江新城' },
        { no: '003', title: '听竹院 · 客厅整木墙', cat: 'LIVING WALL', year: '2023', location: '杭州 · 西湖' },
        { no: '004', title: '一川宅 · 北欧厨房', cat: 'KITCHEN', year: '2023', location: '上海 · 浦东' },
        { no: '005', title: '隐庐 · 主卫浴室柜', cat: 'BATH', year: '2024', location: '北京 · 朝阳' },
      ],
    },

    contact: {
      kicker: '06 — GET IN TOUCH',
      title1: '开始 ', titleItalic: '对话',
      title2: '共塑居所',
      lead: '无论是 6 平米的玄关还是整屋定制 — 留下您的需求，专属设计师将在 24 小时内与您联系。',
      info: [
        { l: '展厅地址', v: '5517 Fort Hamilton Pkwy, Brooklyn, NY 11219', en: 'SHOWROOM' },
        { l: '咨询热线', v: '(718) 851-0747', en: 'HOTLINE' },
        { l: '营业时间', v: '周一至周日 · 10:00 — 21:00', en: 'HOURS' },
      ],
      formTitle: '预约设计师',
      formCode: 'FORM 06.01',
      labels: { name: '称呼 *', phone: '联系方式 *', area: '户型面积', need: '需求描述' },
      placeholders: {
        name: '陈先生 / 李女士',
        phone: '(718) 000-0000',
        area: '例如：120m² / 三室两厅',
        need: '想要定制的空间、风格偏好、心仪材质…',
      },
      consent: '提交即同意我们以来电/微信方式联系您。',
      submit: '提交需求',
      errEmpty: '请填写称呼与联系方式',
      ok: '已提交 · 设计师将在 24 小时内联系您',
    },
    footer: {
      quote: '"We don\'t just build cabinets — we craft the silent architecture of daily life."',
      since: 'EST. 2008 · BROOKLYN',
      navTitle: '导航',
      navItems: ['首页', '关于我们', '服务', '案例展示', '联系我们'],
      svcTitle: '服务',
      svcItems: ['整体橱柜', '步入式衣帽间', '客厅整木墙', '浴室柜', '全屋定制', '维护保养'],
      newsTitle: '订阅 · NEWSLETTER',
      newsDesc: '订阅以获取最新作品、家居灵感与限时活动。',
      copy: '© 2024 GREAT LOVE CABINETRY · 橱柜展示站 · ALL RIGHTS RESERVED',
    },
  },
  en: {
    nav: {
      items: [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About' },
        { id: 'services', label: 'Services' },
        { id: 'projects', label: 'Projects' },
        { id: 'contact', label: 'Contact' },
      ],
      brand: 'Great Love',
      tagline: 'CABINETRY · EST.2008',
      cta: 'Book a Visit',
    },
    hero: {
      kicker: 'No. 01 — INSPIRATION',
      location: 'BROOKLYN · NY',
      eyebrow: 'HANDCRAFTED CABINETRY · SINCE 2008',
      titleLine1Pre: 'Wood · ',
      titleLine1Italic: 'Crafted',
      titleLine2: 'with Soul.',
      desc: 'A cabinet is a footnote to a life. With sixteen years of woodworking devotion,<br/>we craft warmth and proportion uniquely for every family.',
      ctaProjects: 'View Projects',
      cta3D: 'Book 3D Design',
      stats: [
        { num: '16', label: 'Years of Craft', sub: 'YEARS' },
        { num: '2,800+', label: 'Completed Projects', sub: 'PROJECTS' },
        { num: '38', label: 'Process Steps', sub: 'CRAFTS' },
        { num: '100%', label: 'Eco Certified', sub: 'CERT.' },
      ],
      scroll: 'SCROLL',
    },
    marquee: ['Custom Kitchen', 'Cabinetry', 'Wardrobe', 'Walk-in Closet', 'Living Wall', 'Media Wall', 'Vanity', 'Bathroom', 'Whole-Home'],
    about: {
      kicker: '02 — ABOUT US',
      title1: 'One Wood · ', titleAccent1: 'Heart',
      title2: 'One Moment · ', titleAccent2: 'Place',
      lead: 'Since 2008, <i>Great Love</i> has devoted itself to crafting bespoke cabinetry and full-wood interiors for families who value the quality of daily life.',
      body: 'From a single American black walnut board to a cabinet door warmed by the maker\'s fingerprints — we cut with German precision machinery and finish with traditional hand-cut joinery. Every piece passes through 38 procedures, completed by 7 dedicated craftsmen.',
      figLabel: 'FIG · 01',
      noteLabel: "CRAFTSMAN'S NOTE",
      quote: '"Wood speaks softly,<br/>we are merely its translators."',
      author: '— Master / Chen Zhiyuan',
      pillars: [
        { num: '01', title: 'Timber Selection', desc: 'American black walnut, European white oak, Burmese teak — only FAS-grade boards or above.' },
        { num: '02', title: 'Precision Joinery', desc: 'CNC cutting paired with hand-fitted mortise & tenon — built to last a century.' },
        { num: '03', title: 'Eco Finishing', desc: 'German OSMO oils and French Blanchon waxes — zero formaldehyde emission.' },
        { num: '04', title: 'Lifetime Care', desc: '10-year warranty plus lifetime maintenance — every piece is a promise.' },
      ],
      certs: ['ISO 9001', 'FSC Certified', 'CARB-P2', 'China Eco', 'ENF Grade'],
      mastery: '— 16 Years of Mastery —',
    },
    services: {
      kicker: '03 — OUR SERVICES',
      titlePre: 'Bespoke',
      titleSuf: 'for Every',
      titleLine2: 'Corner of Home.',
      lead: 'From a 6-square-meter foyer cabinet to a 380-square-meter whole-home, we offer four signature services — each guided by a dedicated designer from start to finish.',
      list: [
        {
          num: '01', title: 'Kitchen Cabinetry', en: 'Kitchen Cabinetry',
          desc: 'From workflow planning to U-shape, island, or galley layouts — integrated European hardware built to last a century.',
          items: ['Workflow Planning', 'Countertop Selection', 'Drawer System', 'Built-in Appliances'],
        },
        {
          num: '02', title: 'Walk-in Wardrobe', en: 'Walk-in Wardrobe',
          desc: 'Your private dressing space from measurement to install in just 21 days — with smart sensing and concealed storage.',
          items: ['1-on-1 Measurement', 'Smart LED Sensing', 'Concealed Drawers', 'Leather Dividers'],
        },
        {
          num: '03', title: 'Living Room Wall', en: 'Living Room Wall',
          desc: 'TV walls and display cabinetry as one — wood meets stone in a continuous composition reaching to the ceiling.',
          items: ['Full-wall Proportion', 'AV Integration', 'Display Curation', 'Hidden Storage'],
        },
        {
          num: '04', title: 'Bath & Vanity', en: 'Bath & Vanity',
          desc: 'Moisture-resistant substrates and stainless inner liners — vanities that stay new for a decade.',
          items: ['Waterproof Core', 'IP65 Lighting', 'Brass Hardware', 'Stone Countertops'],
        },
      ],
    },
    projects: {
      kicker: '04 — SELECTED WORKS',
      title1: 'Selected ', titleItalic: 'Works',
      lead: 'A curated selection of recent residential works — each one a poem of living, written together with its owner.',
      year: '2024',
      cta: 'View Full Portfolio',
      ending1: 'Another ',
      endingAccent: '2,800+',
      ending2: ' stories — still being written.',
      list: [
        { no: '001', title: 'Mountain View Villa · Main Kitchen', cat: 'KITCHEN', year: '2024', location: 'Brooklyn · NY' },
        { no: '002', title: 'Cloud Nest · Master Wardrobe', cat: 'WARDROBE', year: '2024', location: 'Guangzhou · Zhujiang' },
        { no: '003', title: 'Bamboo Court · Living Wall', cat: 'LIVING WALL', year: '2023', location: 'Hangzhou · West Lake' },
        { no: '004', title: 'Yichuan House · Nordic Kitchen', cat: 'KITCHEN', year: '2023', location: 'Shanghai · Pudong' },
        { no: '005', title: 'Hidden Pavilion · Master Vanity', cat: 'BATH', year: '2024', location: 'Beijing · Chaoyang' },
      ],
    },

    contact: {
      kicker: '06 — GET IN TOUCH',
      title1: 'Begin a ', titleItalic: 'Dialogue',
      title2: 'Shape the Home',
      lead: 'Whether a 6-square-meter foyer or a whole-home commission — share your needs and a dedicated designer will reach out within 24 hours.',
      info: [
        { l: 'Showroom', v: '5517 Fort Hamilton Pkwy, Brooklyn, NY 11219', en: 'SHOWROOM' },
        { l: 'Hotline', v: '(718) 851-0747', en: 'HOTLINE' },
        { l: 'Hours', v: 'Mon — Sun · 10:00 — 21:00', en: 'HOURS' },
      ],
      formTitle: 'Book a Designer',
      formCode: 'FORM 06.01',
      labels: { name: 'Name *', phone: 'Contact *', area: 'Area & Layout', need: 'Your Brief' },
      placeholders: {
        name: 'Mr. Chen / Ms. Li',
        phone: '(718) 000-0000',
        area: 'e.g. 120m² / 3-bed apartment',
        need: 'Spaces to customize, style preferences, materials in mind…',
      },
      consent: 'Submitting means you accept being contacted by phone or WeChat.',
      submit: 'Submit',
      errEmpty: 'Please enter your name and contact',
      ok: 'Received · A designer will reach out within 24 hours',
    },
    footer: {
      quote: '"We don\'t just build cabinets — we craft the silent architecture of daily life."',
      since: 'EST. 2008 · BROOKLYN',
      navTitle: 'Navigation',
      navItems: ['Home', 'About', 'Services', 'Projects', 'Contact'],
      svcTitle: 'Services',
      svcItems: ['Kitchen Cabinetry', 'Walk-in Wardrobe', 'Living Wall', 'Vanity', 'Whole-Home', 'Maintenance'],
      newsTitle: 'Newsletter',
      newsDesc: 'Subscribe for new works, home inspiration, and limited events.',
      copy: '© 2024 GREAT LOVE CABINETRY · 橱柜展示站 · ALL RIGHTS RESERVED',
    },
  },
}

interface I18nCtx {
  lang: Lang
  setLang: (l: Lang) => void
  t: Dict
}

const Ctx = createContext<I18nCtx | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'zh'
    const saved = window.localStorage.getItem('lumi.lang')
    return (saved === 'en' || saved === 'zh') ? saved : 'zh'
  })

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem('lumi.lang', lang)
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
  }, [lang])

  const setLang = (l: Lang) => setLangState(l)

  return (
    <Ctx.Provider value={{ lang, setLang, t: DICT[lang] }}>
      {children}
    </Ctx.Provider>
  )
}

export function useI18n() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useI18n must be inside I18nProvider')
  return v
}

// Helper: render simple inline HTML (italic <i> + line break <br/>)
export function RichText({ html, className }: { html: string; className?: string }) {
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />
}
