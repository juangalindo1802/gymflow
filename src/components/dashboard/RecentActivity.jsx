import { Clock3 } from 'lucide-react'
import Card from '../ui/Card'

function RecentActivity({ items }) {
  return (
    <Card className="p-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-600">
          Actividad
        </p>
        <h3 className="mt-3 font-display text-2xl font-semibold text-slate-950">
          Reciente
        </h3>
      </div>
      <div className="mt-6 space-y-4">
        {items.map((item) => (
          <div
            key={`${item.title}-${item.time}`}
            className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-4 transition hover:border-brand-200 hover:bg-brand-50/40"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-semibold text-slate-900">{item.title}</p>
              <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                <Clock3 size={14} />
                {item.time}
              </span>
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default RecentActivity
