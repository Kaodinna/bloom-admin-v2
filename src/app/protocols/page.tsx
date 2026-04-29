'use client'
import { useEffect, useState } from 'react'
import { PageHeader, StatCard, Card, CardTitle } from '@/components/ui'
import { fetchProtocols, countTodayProtocols } from '@/lib/api'
import { useToast } from '@/lib/toast'

interface BubbleProtocol {
  _id: string; nutrition_plan?: string; supplements?: string; movement?: string
  avoid_today?: string; fertility_tip?: string; baby_focus?: string
  female_risk_summary?: string; male_risk_summary?: string
  job_vitamins?: string; job_foods?: string
  'Created Date'?: number
}

const PROTOCOL_TYPES = [
  { name: 'Pregnant — Trimester 1 (Weeks 1–12)', desc: 'Folate priority · Neural tube formation · Gentle movement only · Morning sickness management', variant: 'active' as const },
  { name: 'Pregnant — Trimester 2 (Weeks 13–26)', desc: 'DHA priority · Brain architecture · Functional strength unlocked · Anatomy scan milestone', variant: 'active' as const },
  { name: 'Pregnant — Trimester 3 (Weeks 27–40)', desc: 'Calcium priority · Birth preparation · Movement capped 50% · Pelvic floor focus', variant: 'active' as const },
  { name: 'Trying to Conceive', desc: 'Folate + CoQ10 · Cycle tracking · Fertile window logic · Partner optimization', variant: 'active' as const },
  { name: 'Postpartum Recovery', desc: 'Iron replenishment · Milk optimization · Pelvic floor restoration · Week-by-week progression', variant: 'active' as const },
]

const BADGE = { active: 'bg-[#E0F2EB] text-[#1A6B42]', beta: 'bg-violet-light text-violet' }

export default function ProtocolsPage() {
  const { toast } = useToast()
  const [recent,  setRecent]  = useState<BubbleProtocol[]>([])
  const [todayN,  setTodayN]  = useState('—')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const [protos, count] = await Promise.all([fetchProtocols(10), countTodayProtocols()])
        setRecent(protos)
        setTodayN(count.toLocaleString())
      } catch {
        toast('Could not load protocols — check API', 'error')
      } finally { setLoading(false) }
    }
    load()
  }, [])

  return (
    <>
      <PageHeader
        title="AI Protocols"
        sub="Stage-based prompt templates that drive the daily protocol engine"
        action={<button onClick={() => toast('Protocol templates are defined in Bubble API Connector prompts')} className="bg-gold text-white text-[.79rem] font-semibold rounded-[9px] px-4 py-[7px] border-none cursor-pointer font-sans hover:opacity-85">View Prompts</button>}
      />

      <div className="grid grid-cols-3 gap-[13px] mb-5">
        <StatCard label="Active Templates"      value="5"            delta="One per journey stage"      deltaUp icon="📋" iconBg="#F5EDD8" />
        <StatCard label="Generated Today"       value={loading ? '…' : todayN} delta="↑ Daily recalibration" deltaUp icon="🔄" iconBg="#E8F2EC" />
        <StatCard label="AI Fields per Protocol" value="10"          delta="nutrition · movement · journey · job" deltaUp icon="🤖" iconBg="#E0F4F4" />
      </div>

      {/* Protocol templates */}
      <div className="mb-5">
        <div className="text-[.68rem] font-bold uppercase tracking-[.8px] text-ink-soft mb-3">Protocol Templates (Bubble Workflow Prompts)</div>
        {PROTOCOL_TYPES.map(p => (
          <div key={p.name} className="bg-ivory border border-cream-dark rounded-xl p-4 mb-[10px] hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-1">
              <div>
                <div className="font-bold text-[.88rem] text-ink">{p.name}</div>
                <div className="text-[.74rem] text-ink-soft mt-[2px] leading-[1.4]">{p.desc}</div>
              </div>
              <span className={`inline-flex items-center px-2 py-[3px] rounded-full text-[.65rem] font-bold flex-shrink-0 ml-3 ${BADGE[p.variant]}`}>{p.variant}</span>
            </div>
            <div className="flex gap-2 mt-3">
              <button onClick={() => toast('Edit prompt in Bubble API Connector → generate_protocol')} className="text-[.72rem] font-semibold border border-cream-dark text-ink-mid rounded-[9px] px-[11px] py-[5px] bg-transparent hover:bg-cream cursor-pointer font-sans">Edit Prompt ↗</button>
              <button onClick={() => toast('View outputs from /obj/protocol')} className="text-[.72rem] font-semibold bg-gold text-white rounded-[9px] px-[11px] py-[5px] border-none cursor-pointer font-sans hover:opacity-85">View Outputs</button>
            </div>
          </div>
        ))}
      </div>

      {/* Recent real protocols from Bubble */}
      <Card>
        <CardTitle>Recent Generated Protocols (Live from Bubble)</CardTitle>
        {loading ? (
          <p className="text-[.78rem] text-ink-soft mt-3">Loading from Bubble…</p>
        ) : recent.length === 0 ? (
          <p className="text-[.78rem] text-ink-soft mt-3">No protocols found — add NEXT_PUBLIC_BUBBLE_BASE_URL to .env.local</p>
        ) : recent.map((p, i) => (
          <div key={p._id} className={`py-3 ${i < recent.length - 1 ? 'border-b border-cream' : ''}`}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="text-[.63rem] text-ink-soft mb-1">
                  {p['Created Date'] ? new Date(p['Created Date']).toLocaleString() : '—'} · {p._id.slice(0,16)}
                </div>
                {p.fertility_tip && (
                  <p className="text-[.76rem] text-ink-mid italic leading-[1.4] mb-1">&ldquo;{p.fertility_tip}&rdquo;</p>
                )}
                <div className="flex flex-wrap gap-1 mt-1">
                  {p.supplements && <span className="text-[.62rem] bg-gold-dim text-brown px-2 py-0.5 rounded-full">{p.supplements.split(',')[0]}…</span>}
                  {p.baby_focus  && <span className="text-[.62rem] bg-sage-light text-sage px-2 py-0.5 rounded-full">Baby: {p.baby_focus.slice(0,40)}…</span>}
                </div>
              </div>
            </div>
          </div>
        ))}
      </Card>
    </>
  )
}
