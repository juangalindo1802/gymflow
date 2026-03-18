import { Menu } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from '../common/Logo'
import Button from '../ui/Button'

const items = [
  { label: 'Beneficios', href: '#benefits' },
  { label: 'Funciones', href: '#features' },
  { label: 'Planes', href: '#pricing' },
  { label: 'Testimonios', href: '#testimonials' },
]

function PublicNavbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-white/60 bg-slate-100/75 backdrop-blur-xl">
      <div className="section-grid flex items-center justify-between py-4">
        <Link to="/">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 lg:flex">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-slate-950"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <NavLink to="/login">
            <Button variant="secondary">Iniciar sesión</Button>
          </NavLink>
          <NavLink to="/register">
            <Button variant="accent">Solicitar acceso</Button>
          </NavLink>
        </div>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 lg:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          <Menu size={20} />
        </button>
      </div>
      {open ? (
        <div className="border-t border-white/60 bg-white/95 lg:hidden">
          <div className="section-grid flex flex-col gap-4 py-5">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-600"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <NavLink to="/login" onClick={() => setOpen(false)}>
              <Button variant="secondary" className="w-full">
                Iniciar sesión
              </Button>
            </NavLink>
            <NavLink to="/register" onClick={() => setOpen(false)}>
              <Button variant="accent" className="w-full">
                Solicitar acceso
              </Button>
            </NavLink>
          </div>
        </div>
      ) : null}
    </header>
  )
}

export default PublicNavbar
