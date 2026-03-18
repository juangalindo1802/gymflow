import { Mail, MapPin, Phone, ShieldCheck, Trophy } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import Badge from '../components/ui/Badge'
import Card from '../components/ui/Card'
import { formatStatusLabel, getBadgeTone } from '../utils/format'

function ProfilePage() {
  const { user } = useAuth()

  return (
    <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
      <Card className="p-6">
        <div className="flex flex-col items-start">
          <div className="flex h-20 w-20 items-center justify-center rounded-[28px] bg-slate-950 text-2xl font-bold text-white">
            {user?.firstName?.[0]}
            {user?.lastName?.[0]}
          </div>
          <h2 className="mt-6 font-display text-3xl font-semibold text-slate-950">
            {user?.firstName} {user?.lastName}
          </h2>
          <p className="mt-2 text-sm text-slate-500">{user?.email}</p>
          <Badge tone={getBadgeTone(user?.role)} className="mt-4">
            {formatStatusLabel(user?.role)}
          </Badge>
        </div>

        <div className="mt-8 space-y-4">
          {[
            { icon: Mail, label: user?.email || '-' },
            { icon: Phone, label: user?.phone || 'No registrado' },
            { icon: MapPin, label: 'Lima, Peru' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-4 text-sm text-slate-700"
            >
              <item.icon size={18} className="text-brand-600" />
              {item.label}
            </div>
          ))}
        </div>
      </Card>

      <div className="space-y-6">
        <Card className="p-6">
          <h3 className="font-display text-2xl font-semibold text-slate-950">
            Informacion de la cuenta
          </h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              ['Rol', formatStatusLabel(user?.role)],
              ['Estado', formatStatusLabel(user?.status)],
              ['Acceso', 'Panel habilitado'],
              ['Ubicacion', 'Sede principal'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-slate-200 p-4">
                <p className="text-sm text-slate-500">{label}</p>
                <p className="mt-2 font-semibold text-slate-900">{value}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-600">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h3 className="font-display text-2xl font-semibold text-slate-950">
                Seguridad y acceso
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Tu cuenta mantiene acceso seguro al panel y protege la informacion
                operativa del equipo y de los clientes.
              </p>
            </div>
          </div>
        </Card>

        <Card className="overflow-hidden bg-slate-950 p-6 text-white">
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-white/10 p-3 text-brand-300">
              <Trophy size={20} />
            </div>
            <div>
              <h3 className="font-display text-2xl font-semibold">
                Operacion centralizada
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Miembros, cobros, clases y seguimiento comercial conviven en una
                misma experiencia de gestion para el gimnasio.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default ProfilePage
