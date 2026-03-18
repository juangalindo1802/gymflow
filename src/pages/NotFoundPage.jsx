import { ArrowLeft, SearchX } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

function NotFoundPage() {
  return (
    <div className="app-shell flex min-h-screen items-center justify-center px-4 py-10">
      <Card className="w-full max-w-2xl p-10 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[28px] bg-slate-950 text-white">
          <SearchX size={30} />
        </div>
        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.32em] text-brand-600">
          Error 404
        </p>
        <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight text-slate-950">
          Esta vista no existe.
        </h1>
        <p className="mt-5 text-base leading-7 text-slate-500">
          La ruta no fue encontrada, pero el sistema sigue listo para volver a
          la landing o al dashboard principal.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link to="/">
            <Button variant="secondary" icon={ArrowLeft}>
              Volver al inicio
            </Button>
          </Link>
          <Link to="/app/dashboard">
            <Button variant="accent">Ir al dashboard</Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}

export default NotFoundPage
