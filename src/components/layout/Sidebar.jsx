import clsx from 'clsx'
import { ChartNoAxesCombined, PanelLeftClose, PanelLeftOpen, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { dashboardNavigation } from '../../constants/navigation'
import Logo from '../common/Logo'

function Sidebar({ collapsed, mobileOpen, onClose }) {
  return (
    <>
      <div
        className={clsx(
          'fixed inset-0 z-30 bg-slate-950/50 backdrop-blur-sm transition lg:hidden',
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={onClose}
      />

      <aside
        className={clsx(
          'fixed inset-y-0 left-0 z-40 flex w-[298px] flex-col border-r border-white/10 bg-[linear-gradient(180deg,#050816_0%,#0f172a_55%,#111c35_100%)] px-5 py-6 text-white shadow-panel transition duration-300 lg:sticky lg:top-0 lg:z-10 lg:h-screen',
          collapsed ? 'lg:w-[108px]' : 'lg:w-[298px]',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        )}
      >
        <div className="flex items-center justify-between">
          <Logo light compact={collapsed} />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 lg:hidden"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-8 hidden lg:block">
          <div className="glass-surface flex items-center justify-between px-3 py-2 text-xs text-slate-300">
            {collapsed ? 'Menu' : 'Modo de navegacion'}
            {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
          </div>
        </div>

        <nav className="mt-8 space-y-2">
          {dashboardNavigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                clsx(
                  'group flex items-center gap-3 rounded-[22px] px-4 py-3 text-sm font-medium transition',
                  isActive
                    ? 'bg-white text-slate-950 shadow-lg shadow-black/10'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white',
                )
              }
            >
              <item.icon size={18} />
              {collapsed ? null : <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto rounded-[28px] border border-white/10 bg-white/5 p-4">
          {collapsed ? (
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-500 text-sm font-bold text-white">
              GF
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-brand-500/15 p-2.5 text-brand-300">
                  <ChartNoAxesCombined size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Ritmo del negocio</p>
                  <p className="text-xs text-slate-400">Vision comercial y operativa</p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-5 text-slate-400">
                Gestiona clientes, cobros y clases desde una sola interfaz con enfoque
                en retencion, ocupacion y seguimiento diario.
              </p>
            </>
          )}
        </div>
      </aside>
    </>
  )
}

export default Sidebar
