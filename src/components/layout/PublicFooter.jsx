import { Link } from 'react-router-dom'
import Logo from '../common/Logo'

function PublicFooter() {
  return (
    <footer className="border-t border-white/60 bg-slate-950 py-10 text-white">
      <div className="section-grid flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-lg">
          <Logo light />
          <p className="mt-5 text-sm leading-6 text-slate-400">
            Plataforma de gestión para gimnasios con foco en operaciones,
            retención y experiencia administrativa moderna.
          </p>
        </div>
        <div className="grid gap-6 text-sm text-slate-400 sm:grid-cols-3">
          <div>
            <p className="font-semibold text-white">Producto</p>
            <p className="mt-3">Dashboard</p>
            <p className="mt-2">Membresías</p>
            <p className="mt-2">Reservas</p>
          </div>
          <div>
            <p className="font-semibold text-white">Empresa</p>
            <p className="mt-3">Sobre GymFlow</p>
            <p className="mt-2">Contacto</p>
            <p className="mt-2">Soporte</p>
          </div>
          <div>
            <p className="font-semibold text-white">Acceso</p>
            <Link to="/login" className="mt-3 block">
              Login
            </Link>
            <Link to="/register" className="mt-2 block">
              Registro
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default PublicFooter
