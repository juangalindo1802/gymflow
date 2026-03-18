import { ArrowUpRight, CreditCard, Dumbbell, Package, Search, UsersRound } from 'lucide-react'
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../ui/Card'
import Skeleton from '../ui/Skeleton'

const sectionConfig = {
  members: {
    label: 'Miembros',
    icon: UsersRound,
  },
  payments: {
    label: 'Pagos',
    icon: CreditCard,
  },
  classes: {
    label: 'Clases',
    icon: Dumbbell,
  },
  plans: {
    label: 'Planes',
    icon: Package,
  },
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-[28px] border border-dashed border-slate-200 bg-slate-50/80 px-6 py-10 text-center">
      <div className="rounded-2xl bg-white p-3 text-slate-400 shadow-sm">
        <Search size={18} />
      </div>
      <p className="mt-4 text-sm font-semibold text-slate-900">Sin coincidencias por ahora</p>
      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
        Prueba con un nombre, referencia de pago, entrenador o plan para encontrar resultados.
      </p>
    </div>
  )
}

function LoadingState() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((item) => (
        <div key={item} className="space-y-2 rounded-[26px] border border-slate-200 bg-slate-50/80 p-4">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-52" />
        </div>
      ))}
    </div>
  )
}

function GlobalSearchPanel({ query, results, loading, onNavigate }) {
  const navigate = useNavigate()
  const sections = useMemo(
    () =>
      Object.entries(results).filter(([, items]) => items.length > 0),
    [results],
  )

  const handleNavigate = (href) => {
    navigate(href)
    onNavigate()
  }

  return (
    <Card className="absolute right-0 top-[calc(100%+14px)] z-50 w-[min(720px,calc(100vw-2rem))] overflow-hidden border border-white/70 bg-white/95 p-0 shadow-panel">
      <div className="border-b border-slate-200 bg-slate-50/85 px-5 py-4">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
          Busqueda global
        </p>
        <p className="mt-2 text-sm text-slate-600">
          Resultados relacionados con “{query}”
        </p>
      </div>

      <div className="max-h-[70vh] overflow-y-auto p-5">
        {loading ? <LoadingState /> : null}

        {!loading && sections.length === 0 ? <EmptyState /> : null}

        {!loading && sections.length > 0 ? (
          <div className="grid gap-4 lg:grid-cols-2">
            {sections.map(([sectionKey, items]) => {
              const Icon = sectionConfig[sectionKey].icon

              return (
                <div key={sectionKey} className="rounded-[28px] border border-slate-200 bg-slate-50/80 p-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-white p-2 text-brand-600 shadow-sm">
                      <Icon size={16} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-950">
                        {sectionConfig[sectionKey].label}
                      </p>
                      <p className="text-xs text-slate-500">
                        {items.length} resultado{items.length === 1 ? '' : 's'}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2">
                    {items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleNavigate(item.href)}
                        className="flex w-full items-start justify-between gap-3 rounded-2xl border border-transparent bg-white px-4 py-3 text-left transition hover:border-brand-200 hover:bg-brand-50/55"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-900">
                            {item.title}
                          </p>
                          <p className="mt-1 truncate text-sm text-slate-500">
                            {item.description}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                            {item.meta}
                          </span>
                          <ArrowUpRight size={14} className="text-slate-400" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        ) : null}
      </div>
    </Card>
  )
}

export default GlobalSearchPanel
