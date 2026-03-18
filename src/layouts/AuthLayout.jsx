import { Outlet } from 'react-router-dom'

function AuthLayout() {
  return (
    <div className="app-shell relative flex min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(13,149,239,0.2),_transparent_26%),radial-gradient(circle_at_bottom_right,_rgba(20,184,166,0.18),_transparent_22%)]" />
      <div className="relative grid min-h-screen w-full lg:grid-cols-[1.1fr_0.9fr]">
        <div className="hidden bg-hero-radial px-8 py-12 text-white lg:flex lg:flex-col lg:justify-between xl:px-16">
          <div>
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-100">
              GymFlow
              <span className="rounded-full bg-accent-500/20 px-2 py-0.5 text-xs text-accent-500">
                Gestion integral
              </span>
            </div>
            <div className="mt-16 max-w-xl">
              <p className="text-sm uppercase tracking-[0.35em] text-brand-200">
                Operacion diaria
              </p>
              <h1 className="mt-6 font-display text-5xl font-semibold leading-tight">
                Administra tu gimnasio con una experiencia lista para escalar.
              </h1>
              <p className="mt-6 text-lg text-slate-300">
                Controla miembros, pagos, clases y rendimiento diario desde un
                solo lugar, con una experiencia clara para recepcion, ventas y administracion.
              </p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ['+28%', 'retencion mensual'],
              ['142', 'reservas esta semana'],
              ['96%', 'pagos cobrados a tiempo'],
            ].map(([value, label]) => (
              <div
                key={label}
                className="glass-surface p-5 text-left shadow-panel"
              >
                <p className="text-3xl font-bold text-white">{value}</p>
                <p className="mt-2 text-sm text-slate-300">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex items-center justify-center px-4 py-10 sm:px-6 lg:px-10">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default AuthLayout
