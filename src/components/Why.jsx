import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Icon from './Icon'
import { BrowserFrame, GradText, Reveal, Tag } from './ui'
import { whyItems } from '../data/content'

const DURATION = 6000

const Row = ({ head, children }) => (
  <div className={`grid grid-cols-[1.4fr_1fr_1fr] items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-[13px] ${head ? 'bg-navy text-[12px] font-bold text-white' : 'odd:bg-slate-50'}`}>{children}</div>
)
const Who = ({ c, t, name }) => (
  <span className="flex items-center gap-2 font-semibold"><i className={`grid h-6 w-6 shrink-0 place-items-center rounded-lg text-[10px] font-bold not-italic text-white ${c}`}>{t}</i>{name}</span>
)
function Card({ title, badge, children }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-lift">
      <div className="mb-3.5 flex items-center justify-between"><b className="text-[15px] text-navy">{title}</b>
        {badge && <span className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-bold text-brand">{badge}</span>}</div>
      {children}
    </div>
  )
}

const coded = {
  crm: (
    <Card title="Leads" badge="Unified feed from WhatsApp, website form & calls">
      <div className="mb-3 grid grid-cols-4 gap-2 text-center">
        {[['Total Leads', '24'], ['Pipeline Value', '₹3.2L'], ['Sources', '3'], ['Conversion', '38%']].map(([l, v]) => (
          <div key={l} className="rounded-xl border border-line p-2"><div className="text-[10px] font-semibold text-muted">{l}</div><div className="text-base font-black text-navy">{v}</div></div>
        ))}
      </div>
      <Row head><span>Lead</span><span>Source</span><span>Status</span></Row>
      <Row><Who c="bg-violet-600" t="AK" name="Arjun Kirana" /><span>WhatsApp</span><Tag>Converted</Tag></Row>
      <Row><Who c="bg-amber-500" t="MT" name="Mehta Traders" /><span>Website form</span><Tag tone="orange">Follow-up</Tag></Row>
      <Row><Who c="bg-rose-600" t="GH" name="Green Hotel" /><span>Call</span><Tag tone="blue">Quotation sent</Tag></Row>
      <Row><Who c="bg-blue-600" t="SP" name="Sai Pharma" /><span>WhatsApp</span><Tag tone="violet">New</Tag></Row>
    </Card>
  ),
  delivery: (
    <Card title="Today's Sales" badge="Live">
      <div className="mb-3 grid grid-cols-3 gap-2.5">
        {[['Orders', '128', 'from-green-700 to-green-900'], ['Delivered', '104', 'from-sky-600 to-blue-700'], ['Pending', '24', 'from-amber-400 to-amber-500']].map(([l, v, g]) => (
          <div key={l} className={`rounded-xl bg-gradient-to-br ${g} p-3 text-xs font-semibold text-white`}>{l}<strong className="block text-xl">{v}</strong></div>
        ))}
      </div>
      <Row head><span>Delivery</span><span>Proof of Delivery</span><span>Status</span></Row>
      <Row><span>SO-2041 · Andheri</span><span>📷 Photo + ✍ Sign</span><Tag>Delivered</Tag></Row>
      <Row><span>SO-2042 · Borivali</span><span>—</span><Tag tone="blue">On vehicle</Tag></Row>
      <Row><span>SO-2043 · Malad</span><span>📷 Photo</span><Tag tone="orange">Partial</Tag></Row>
    </Card>
  ),
  invoice: (
    <Card title="Sales Invoice · INV-00318" badge="GST">
      <Row head><span>Item</span><span>Qty</span><span>Amount</span></Row>
      <Row><span>20L Water Jar</span><span>50</span><span>₹2,500.00</span></Row>
      <Row><span>1L Bottle (Case)</span><span>20</span><span>₹3,600.00</span></Row>
      <Row><span>CGST 9% + SGST 9%</span><span>—</span><span>₹1,098.00</span></Row>
      <div className="mt-1 grid grid-cols-[1.4fr_1fr_1fr] px-3 py-2.5 font-black text-navy"><span>Grand Total</span><span /><span>₹7,198.00</span></div>
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.4, type: 'spring' }}
        className="mt-2 flex items-center justify-between rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white">
        <span className="flex items-center gap-2"><Icon name="rupee" className="h-4 w-4" />Payment link sent via Razorpay</span>
        <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">Paid ✓</span>
      </motion.div>
    </Card>
  ),
}

export default function Why() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused) return
    const t = setTimeout(() => setActive((a) => (a + 1) % whyItems.length), DURATION)
    return () => clearTimeout(t)
  }, [active, paused])
  const cur = whyItems[active]

  return (
    <section id="why" className="scroll-mt-20 bg-gradient-to-b from-white to-page py-20 lg:py-28">
      <div className="container-x">
        <Reveal as="h2" className="max-w-3xl text-3xl font-black tracking-tight text-navy sm:text-4xl lg:text-[50px] lg:leading-[1.12]">
          Why Beas Suite is the <GradText>all-in-one</GradText> software for growing businesses
        </Reveal>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[0.95fr_1.25fr] lg:gap-14" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div>
            {whyItems.map((w, i) => {
              const on = i === active
              return (
                <button key={w.id} onClick={() => setActive(i)} className={`relative block w-full border-b border-line py-5 pl-6 text-left transition ${on ? '' : 'opacity-60 hover:opacity-100'}`}>
                  <span className={`absolute left-0 top-5 bottom-5 w-[3px] rounded-full transition ${on ? 'bg-emerald-500' : 'bg-transparent'}`} />
                  <div className="flex items-start gap-5">
                    <span className={`text-3xl font-black tabular-nums transition ${on ? 'text-navy' : 'text-slate-300'}`}>{String(i + 1).padStart(2, '0')}</span>
                    <div className="flex-1">
                      <span className={`inline-block rounded-full px-3 py-1 text-[11px] font-extrabold tracking-wide ${w.tagCls}`}>{w.tag}</span>
                      <h3 className={`mt-2 font-extrabold text-navy transition-all ${on ? 'text-xl' : 'text-[17px]'}`}>{w.title}</h3>
                      <AnimatePresence initial={false}>
                        {on && (
                          <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }}
                            className="overflow-hidden text-[15px] text-muted"><span className="block pt-2">{w.text}</span></motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                  {on && (
                    <span className="absolute bottom-0 left-0 h-[2px] w-full overflow-hidden">
                      <motion.span key={`${active}-${paused}`} initial={{ width: '0%' }} animate={{ width: paused ? '0%' : '100%' }}
                        transition={{ duration: paused ? 0 : DURATION / 1000, ease: 'linear' }} className="block h-full bg-emerald-500" />
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          <div className="relative min-h-[320px]">
            <div className="absolute -inset-6 -z-10 rounded-[40px] bg-gradient-to-br from-violet-200/60 via-emerald-100/50 to-rose-100/60 blur-2xl" />
            <AnimatePresence mode="wait">
              <motion.div key={cur.id} initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20, scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                {cur.visual.type === 'img'
                  ? <BrowserFrame src={cur.visual.src} alt={cur.visual.alt} />
                  : coded[cur.visual.type]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
