import { Bell, Columns2, LogOut, Search } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { dashboardNavigation } from '../../constants/navigation'
import { useAuth } from '../../hooks/useAuth'
import useClickOutside from '../../hooks/useClickOutside'
import useGlobalSearch from '../../hooks/useGlobalSearch'
import useNotifications from '../../hooks/useNotifications'
import GlobalSearchPanel from './GlobalSearchPanel'
import NotificationsPanel from './NotificationsPanel'

const pageTitles = {
  '/app/dashboard': {
    title: 'Centro de control',
    description: 'Vista general de metricas, ingresos, ocupacion y actividad reciente del gimnasio.',
  },
  '/app/members': {
    title: 'Gestion de miembros',
    description: 'Controla altas, seguimiento comercial, estado y datos clave de cada cliente.',
  },
  '/app/memberships': {
    title: 'Membresias activas',
    description: 'Administra vigencias, renovaciones y casos que requieren seguimiento cercano.',
  },
  '/app/plans': {
    title: 'Planes y beneficios',
    description: 'Ordena la oferta comercial y presenta cada plan con claridad para el equipo.',
  },
  '/app/payments': {
    title: 'Cobros y pagos',
    description: 'Supervisa referencias, estados de cobro y salud financiera del negocio.',
  },
  '/app/classes': {
    title: 'Clases y reservas',
    description: 'Monitorea agenda, entrenadores, cupos y ritmo diario de ocupacion.',
  },
  '/app/profile': {
    title: 'Perfil administrativo',
    description: 'Centraliza la informacion de la cuenta y el acceso principal al sistema.',
  },
}

function Topbar({ collapsed, onToggleCollapse }) {
  const location = useLocation()
  const { user, logout } = useAuth()
  const [searchValue, setSearchValue] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const searchRef = useRef(null)
  const notificationsRef = useRef(null)
  const current = pageTitles[location.pathname] ?? pageTitles['/app/dashboard']
  const currentNav =
    dashboardNavigation.find((item) => item.to === location.pathname)?.label ?? 'App'

  const { query, results, totalResults, loading: searchLoading } = useGlobalSearch(searchValue)
  const {
    notifications,
    loading: notificationsLoading,
    unreadCount,
    markAllAsRead,
  } = useNotifications()

  useClickOutside(searchRef, () => setSearchOpen(false), searchOpen)
  useClickOutside(
    notificationsRef,
    () => setNotificationsOpen(false),
    notificationsOpen,
  )

  const searchActive = useMemo(
    () => searchOpen && searchValue.trim().length >= 2,
    [searchOpen, searchValue],
  )

  const handleOpenNotifications = () => {
    setNotificationsOpen((currentState) => {
      const nextState = !currentState

      if (nextState) {
        markAllAsRead()
      }

      return nextState
    })
  }

  return (
    <div className="flex flex-1 items-center justify-between gap-4">
      <div className="min-w-0">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.28em] text-slate-500">
          <span>GymFlow</span>
          <span className="text-slate-300">/</span>
          <span>{currentNav}</span>
        </div>
        <h1 className="mt-2 truncate font-display text-2xl font-semibold tracking-tight text-slate-950">
          {current.title}
        </h1>
        <p className="mt-1 hidden text-sm text-slate-500 sm:block">
          {current.description}
        </p>
      </div>

      <div className="hidden items-center gap-3 xl:flex">
        <button
          type="button"
          onClick={onToggleCollapse}
          className="inline-flex h-11 items-center gap-2 rounded-2xl border border-slate-200/80 bg-white/85 px-4 text-sm font-medium text-slate-700 shadow-sm transition hover:border-brand-200 hover:text-brand-700"
        >
          <Columns2 size={16} />
          {collapsed ? 'Expandir' : 'Compactar'}
        </button>
      </div>

      <div className="flex items-center gap-3">
        <div ref={searchRef} className="relative hidden md:block">
          <label className="flex min-w-[320px] items-center gap-3 rounded-[24px] border border-slate-200/80 bg-white/90 px-4 py-3 shadow-sm transition focus-within:border-brand-200 focus-within:ring-4 focus-within:ring-brand-100">
            <Search size={16} className="text-slate-400" />
            <input
              value={searchValue}
              onChange={(event) => {
                setSearchValue(event.target.value)
                setSearchOpen(true)
              }}
              onFocus={() => setSearchOpen(true)}
              placeholder="Buscar miembros, pagos, clases o planes..."
              className="w-full border-none bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              {query && totalResults ? `${totalResults} resultados` : 'Global'}
            </span>
          </label>

          {searchActive ? (
            <GlobalSearchPanel
              query={query}
              results={results}
              loading={searchLoading}
              onNavigate={() => {
                setSearchOpen(false)
                setSearchValue('')
              }}
            />
          ) : null}
        </div>

        <div ref={notificationsRef} className="relative">
          <button
            type="button"
            onClick={handleOpenNotifications}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200/80 bg-white/90 text-slate-700 shadow-sm transition hover:border-brand-200 hover:text-brand-700"
          >
            <Bell size={18} />
            {unreadCount > 0 ? (
              <span className="absolute right-1.5 top-1.5 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1.5 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            ) : null}
          </button>

          {notificationsOpen ? (
            <NotificationsPanel
              notifications={notifications}
              loading={notificationsLoading}
              onClose={() => setNotificationsOpen(false)}
              onMarkAllRead={markAllAsRead}
            />
          ) : null}
        </div>

        <button
          type="button"
          onClick={logout}
          className="inline-flex items-center gap-3 rounded-[24px] border border-slate-200/80 bg-white/90 px-3 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:border-brand-200 hover:text-brand-700"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-slate-950 text-xs font-bold text-white">
            {user?.firstName?.[0]}
            {user?.lastName?.[0]}
          </div>
          <div className="hidden text-left xl:block">
            <p className="text-sm font-semibold text-slate-900">{user?.firstName || 'Salir'}</p>
            <p className="text-xs text-slate-500">Cerrar sesion</p>
          </div>
          <LogOut size={16} className="hidden xl:block" />
        </button>
      </div>
    </div>
  )
}

export default Topbar
