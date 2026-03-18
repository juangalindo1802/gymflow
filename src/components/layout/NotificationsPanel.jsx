import clsx from 'clsx'
import { Bell, ChevronRight, CircleAlert, CircleCheckBig, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Card from '../ui/Card'
import Button from '../ui/Button'
import Skeleton from '../ui/Skeleton'

const toneClasses = {
  info: 'bg-brand-50 text-brand-700',
  warning: 'bg-amber-50 text-amber-700',
  success: 'bg-emerald-50 text-emerald-700',
}

const toneIcons = {
  info: Sparkles,
  warning: CircleAlert,
  success: CircleCheckBig,
}

function NotificationsPanel({ notifications, loading, onClose, onMarkAllRead }) {
  const navigate = useNavigate()

  const handleNavigate = (href) => {
    onMarkAllRead()
    onClose()
    navigate(href)
  }

  return (
    <Card className="absolute right-0 top-[calc(100%+14px)] z-50 w-[min(420px,calc(100vw-2rem))] overflow-hidden border border-white/70 bg-white/95 p-0 shadow-panel">
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50/85 px-5 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
            Centro de alertas
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Seguimiento comercial y operativo del dia
          </p>
        </div>
        <Button variant="subtle" className="px-3 py-2 text-xs" onClick={onMarkAllRead}>
          Marcar todo
        </Button>
      </div>

      <div className="max-h-[70vh] overflow-y-auto p-5">
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-4">
                <Skeleton className="h-4 w-44" />
                <Skeleton className="mt-3 h-3 w-full" />
                <Skeleton className="mt-2 h-3 w-4/5" />
              </div>
            ))}
          </div>
        ) : null}

        {!loading && notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[28px] border border-dashed border-slate-200 bg-slate-50/80 px-6 py-10 text-center">
            <div className="rounded-2xl bg-white p-3 text-slate-400 shadow-sm">
              <Bell size={18} />
            </div>
            <p className="mt-4 text-sm font-semibold text-slate-900">Todo en orden</p>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              No hay alertas nuevas para el equipo en este momento.
            </p>
          </div>
        ) : null}

        {!loading && notifications.length > 0 ? (
          <div className="space-y-3">
            {notifications.map((notification) => {
              const Icon = toneIcons[notification.tone]

              return (
                <button
                  key={notification.id}
                  type="button"
                  onClick={() => handleNavigate(notification.href)}
                  className="flex w-full items-start gap-3 rounded-[24px] border border-slate-200 bg-slate-50/80 p-4 text-left transition hover:border-brand-200 hover:bg-brand-50/45"
                >
                  <div className={clsx('rounded-2xl p-2.5', toneClasses[notification.tone])}>
                    <Icon size={16} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-950">
                      {notification.title}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {notification.description}
                    </p>
                  </div>
                  <ChevronRight size={16} className="mt-1 shrink-0 text-slate-400" />
                </button>
              )
            })}
          </div>
        ) : null}
      </div>
    </Card>
  )
}

export default NotificationsPanel
