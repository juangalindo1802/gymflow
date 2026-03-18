import { ArrowUpRight, MoveRight } from 'lucide-react'
import Card from '../ui/Card'

function KpiCard({ item }) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="relative p-5">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 via-cyan-400 to-emerald-400" />
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-slate-500">{item.label}</p>
            <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-slate-950">
              {item.value}
            </p>
          </div>
          <div className="rounded-2xl bg-slate-950 p-3 text-white shadow-lg shadow-slate-950/10">
            <ArrowUpRight size={18} />
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <MoveRight size={14} />
            {item.trend}
          </span>
          <span className="text-right text-xs text-slate-500">{item.detail}</span>
        </div>
      </div>
    </Card>
  )
}

export default KpiCard
