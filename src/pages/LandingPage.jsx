import {
  ArrowRight,
  BarChart3,
  CalendarRange,
  Check,
  CreditCard,
  ShieldCheck,
  Sparkles,
  Users2,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import { plans, testimonials } from '../data/mock'

const benefits = [
  {
    icon: BarChart3,
    title: 'Metricas accionables',
    description:
      'KPI claros para supervisar ingresos, retencion, ocupacion y rendimiento comercial.',
  },
  {
    icon: CreditCard,
    title: 'Pagos bajo control',
    description:
      'Historial de cobros, estados visuales y panel operativo para reducir morosidad.',
  },
  {
    icon: CalendarRange,
    title: 'Reservas inteligentes',
    description:
      'Agenda clases, cupos y entrenadores desde una experiencia simple para el staff.',
  },
  {
    icon: ShieldCheck,
    title: 'Operacion ordenada',
    description:
      'Flujos consistentes para administracion, ventas y atencion del gimnasio.',
  },
]

const features = [
  'Panel ejecutivo con metricas y actividad reciente',
  'Gestion de clientes con filtros, estados y acciones rapidas',
  'Planes y membresias con beneficios bien organizados',
  'Cobros y reservas con seguimiento claro para el equipo',
]

function LandingPage() {
  return (
    <main>
      <section className="bg-hero-radial pb-20 pt-10 text-white">
        <div className="section-grid grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:py-12">
          <div>
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-slate-100">
              <Sparkles size={16} className="text-brand-300" />
              Plataforma de gestion para gimnasios modernos
            </div>
            <h1 className="mt-8 max-w-3xl font-display text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">
              Opera tu gimnasio con la claridad de un software premium.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              GymFlow centraliza miembros, pagos, reservas y metricas en una
              experiencia visual pulida, lista para vender mejor tu servicio y
              escalar la operacion.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link to="/register">
                <Button variant="accent" className="w-full sm:w-auto" icon={ArrowRight}>
                  Probar experiencia
                </Button>
              </Link>
              <Link to="/app/dashboard">
                <Button
                  variant="secondary"
                  className="w-full border-white/15 bg-white/10 text-white hover:bg-white/20 sm:w-auto"
                >
                  Ver panel
                </Button>
              </Link>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                ['+1.2k', 'miembros gestionados'],
                ['$24.8k', 'ingresos del mes'],
                ['92%', 'ocupacion promedio'],
              ].map(([value, label]) => (
                <div key={label} className="glass-surface p-5">
                  <p className="text-3xl font-bold text-white">{value}</p>
                  <p className="mt-2 text-sm text-slate-300">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <Card className="overflow-hidden border-white/10 bg-white/10 p-0 text-white shadow-panel">
            <div className="border-b border-white/10 px-6 py-5">
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand-200">
                Snapshot operativo
              </p>
            </div>
            <div className="space-y-6 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  ['Miembros activos', '1,096'],
                  ['Cobranza mensual', '$24,860'],
                  ['Clases hoy', '18'],
                  ['Reservas', '146'],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-slate-300">{label}</p>
                    <p className="mt-3 text-2xl font-semibold text-white">{value}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-[28px] border border-brand-400/20 bg-slate-950/50 p-5">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>Pipeline comercial</span>
                  <span>Este mes</span>
                </div>
                <div className="mt-4 space-y-3">
                  {[
                    ['Leads nuevos', '48'],
                    ['Tours programados', '19'],
                    ['Conversion a membresia', '31%'],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
                      <span className="text-sm text-slate-300">{label}</span>
                      <span className="font-semibold text-white">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section id="benefits" className="py-20">
        <div className="section-grid">
          <SectionHeading
            align="center"
            eyebrow="Beneficios"
            title="Disenado para verse serio, vender bien y operar mejor."
            description="Cada bloque esta pensado para transmitir orden, control y confianza en cada punto de contacto con el negocio."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {benefits.map((benefit) => (
              <Card key={benefit.title} className="p-6">
                <div className="inline-flex rounded-2xl bg-brand-50 p-3 text-brand-600">
                  <benefit.icon size={22} />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-slate-950">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {benefit.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-20">
        <div className="section-grid grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Funcionalidades"
              title="Una suite operativa completa para gimnasios y studios."
              description="Desde la captacion hasta la cobranza, todo mantiene un mismo lenguaje visual para que el equipo trabaje con claridad."
            />
            <div className="mt-8 space-y-4">
              {features.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm"
                >
                  <div className="mt-0.5 rounded-full bg-emerald-50 p-1 text-emerald-600">
                    <Check size={14} />
                  </div>
                  <p className="text-sm leading-6 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <Card className="overflow-hidden bg-slate-950 p-0 text-white">
            <div className="grid gap-6 p-6 lg:grid-cols-2">
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                <p className="text-sm text-slate-400">Control de clientes</p>
                <p className="mt-2 font-display text-2xl font-semibold text-white">
                  Filtros, estados y acciones rapidas
                </p>
                <div className="mt-6 space-y-3">
                  {['Activos', 'Pendientes', 'Vencidos'].map((status) => (
                    <div key={status} className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
                      <span>{status}</span>
                      <span className="text-slate-300">
                        {status === 'Activos'
                          ? '1,096'
                          : status === 'Pendientes'
                            ? '84'
                            : '37'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-[28px] border border-white/10 bg-brand-500/10 p-5">
                <p className="text-sm text-brand-200">Pagos y reservas</p>
                <p className="mt-2 font-display text-2xl font-semibold">
                  Estados claros y lectura inmediata
                </p>
                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl bg-white/10 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-300">Cobrado</span>
                      <span className="text-sm font-semibold text-white">96%</span>
                    </div>
                    <div className="mt-3 h-2 rounded-full bg-white/10">
                      <div className="h-2 w-[96%] rounded-full bg-accent-500" />
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-300">Reservas confirmadas</span>
                      <span className="text-sm font-semibold text-white">146</span>
                    </div>
                    <div className="mt-3 h-2 rounded-full bg-white/10">
                      <div className="h-2 w-[82%] rounded-full bg-brand-300" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section id="pricing" className="py-20">
        <div className="section-grid">
          <SectionHeading
            align="center"
            eyebrow="Planes"
            title="Membresias presentadas con una estetica comercial convincente."
            description="Presenta tu oferta con una estructura clara para facilitar la venta y la comparacion entre planes."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <Card key={plan.id} className="overflow-hidden p-0">
                <div className={`bg-gradient-to-br ${plan.accent} p-6 text-white`}>
                  <p className="text-sm uppercase tracking-[0.32em] text-white/80">
                    {plan.duration}
                  </p>
                  <h3 className="mt-4 font-display text-3xl font-semibold">
                    {plan.name}
                  </h3>
                  <p className="mt-4 text-4xl font-bold">{plan.price}</p>
                </div>
                <div className="space-y-4 p-6">
                  {plan.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-start gap-3">
                      <div className="mt-1 rounded-full bg-brand-50 p-1 text-brand-600">
                        <Check size={14} />
                      </div>
                      <p className="text-sm text-slate-600">{benefit}</p>
                    </div>
                  ))}
                  <Button variant="secondary" className="mt-6 w-full">
                    Configurar plan
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20">
        <div className="section-grid">
          <SectionHeading
            align="center"
            eyebrow="Testimonios"
            title="Una interfaz que transmite orden, confianza y valor."
            description="La forma de presentar tu operacion tambien influye en la percepcion del servicio y la confianza del cliente."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name} className="p-6">
                <Users2 size={24} className="text-brand-500" />
                <p className="mt-6 text-base leading-7 text-slate-700">
                  “{testimonial.quote}”
                </p>
                <div className="mt-8">
                  <p className="font-semibold text-slate-950">{testimonial.name}</p>
                  <p className="mt-1 text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="section-grid">
          <div className="overflow-hidden rounded-[36px] bg-slate-950 px-6 py-12 text-white shadow-panel sm:px-10 lg:px-14">
            <p className="text-sm uppercase tracking-[0.32em] text-brand-300">
              Call to action
            </p>
            <h2 className="mt-6 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Convierte la gestion del gimnasio en una experiencia de producto.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              Reune ventas, atencion, renovaciones y agenda en una sola experiencia
              para que tu equipo responda mas rapido y tu negocio se vea mas solido.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link to="/app/dashboard">
                <Button variant="accent">Explorar panel</Button>
              </Link>
              <Link to="/register">
                <Button
                  variant="secondary"
                  className="border-white/15 bg-white/10 text-white hover:bg-white/20"
                >
                  Solicitar acceso
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default LandingPage
