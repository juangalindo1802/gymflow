import { useState } from 'react'
import { CheckCircle2, CircleAlert, Info, X } from 'lucide-react'
import { ToastContext } from './toast-context'

const toneStyles = {
  success: {
    icon: CheckCircle2,
    wrapper: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  },
  error: {
    icon: CircleAlert,
    wrapper: 'border-rose-200 bg-rose-50 text-rose-800',
  },
  info: {
    icon: Info,
    wrapper: 'border-brand-200 bg-brand-50 text-brand-800',
  },
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const removeToast = (id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }

  const showToast = ({ title, description, tone = 'info' }) => {
    const id = crypto.randomUUID()
    setToasts((current) => [...current, { id, title, description, tone }])
    window.setTimeout(() => removeToast(id), 4000)
  }

  const value = {
    showToast,
    success: (title, description) => showToast({ title, description, tone: 'success' }),
    error: (title, description) => showToast({ title, description, tone: 'error' }),
    info: (title, description) => showToast({ title, description, tone: 'info' }),
  }

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-[100] flex w-full max-w-sm flex-col gap-3">
        {toasts.map((toast) => {
          const Icon = toneStyles[toast.tone].icon
          return (
            <div
              key={toast.id}
              className={`panel-surface flex items-start gap-3 rounded-3xl border px-4 py-4 shadow-panel ${toneStyles[toast.tone].wrapper}`}
            >
              <Icon size={18} className="mt-0.5 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">{toast.title}</p>
                {toast.description ? (
                  <p className="mt-1 text-sm opacity-80">{toast.description}</p>
                ) : null}
              </div>
              <button type="button" onClick={() => removeToast(toast.id)}>
                <X size={16} />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}
