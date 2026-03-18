import { CalendarClock, CreditCard, UserPlus } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AttendanceChart from '../components/dashboard/AttendanceChart'
import KpiCard from '../components/dashboard/KpiCard'
import RecentActivity from '../components/dashboard/RecentActivity'
import RevenueChart from '../components/dashboard/RevenueChart'
import EmptyState from '../components/ui/EmptyState'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Spinner from '../components/ui/Spinner'
import { getClasses } from '../services/classService'
import { getDashboardMetrics } from '../services/dashboardService'
import { getMembers } from '../services/memberService'
import { getMemberships } from '../services/membershipService'
import { getPayments } from '../services/paymentService'
import { formatCurrency, formatDate, formatStatusLabel } from '../utils/format'
import { getErrorMessage } from '../utils/http'

function DashboardPage() {
  const navigate = useNavigate()
  const [metrics, setMetrics] = useState(null)
  const [revenueData, setRevenueData] = useState([])
  const [attendanceData, setAttendanceData] = useState([])
  const [recentPayments, setRecentPayments] = useState([])
  const [recentMembers, setRecentMembers] = useState([])
  const [recentActivity, setRecentActivity] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [dashboard, paymentsResponse, classesResponse, membersResponse, membershipsResponse] =
          await Promise.all([
            getDashboardMetrics(),
            getPayments({ limit: 24 }),
            getClasses({ limit: 12 }),
            getMembers({ limit: 6 }),
            getMemberships({ limit: 60 }),
          ])

        const payments = paymentsResponse.items
        const classes = classesResponse.items
        const members = membersResponse.items
        const memberships = membershipsResponse.items

        const paymentByMonth = payments.reduce((accumulator, payment) => {
          const month = new Date(payment.paymentDate).toLocaleString('en-US', {
            month: 'short',
          })
          const existing = accumulator[month] || { name: month, revenue: 0, members: 0 }
          existing.revenue += Number(payment.amount)
          accumulator[month] = existing
          return accumulator
        }, {})

        memberships.forEach((membership) => {
          const month = new Date(membership.startDate).toLocaleString('en-US', {
            month: 'short',
          })
          const existing = paymentByMonth[month] || { name: month, revenue: 0, members: 0 }
          existing.members += 1
          paymentByMonth[month] = existing
        })

        const chartRevenue = Object.values(paymentByMonth).slice(-6)
        const chartAttendance = classes.slice(0, 6).map((item) => ({
          name: item.title.split(' ')[0],
          bookings: item.enrolledCount,
          capacity: item.capacity,
        }))

        const activityItems = [
          ...payments.slice(0, 2).map((payment) => ({
            title: `Cobro ${formatStatusLabel(payment.status)}`,
            description: `${payment.member.firstName} ${payment.member.lastName} registro ${formatCurrency(payment.amount)} el ${formatDate(payment.paymentDate)}.`,
            time: formatDate(payment.paymentDate),
          })),
          ...members.slice(0, 2).map((member) => ({
            title: 'Nuevo contacto gestionado',
            description: `${member.firstName} ${member.lastName} figura en seguimiento con estado ${formatStatusLabel(member.status)}.`,
            time: formatDate(member.joinedAt),
          })),
          ...classes.slice(0, 2).map((gymClass) => ({
            title: 'Clase en agenda',
            description: `${gymClass.title} con ${gymClass.enrolledCount}/${gymClass.capacity} cupos ocupados.`,
            time: formatDate(gymClass.date),
          })),
        ].slice(0, 6)

        setMetrics(dashboard)
        setRevenueData(chartRevenue)
        setAttendanceData(chartAttendance)
        setRecentPayments(payments.slice(0, 4))
        setRecentMembers(members.slice(0, 4))
        setRecentActivity(activityItems)
      } catch (loadError) {
        setError(getErrorMessage(loadError, 'No se pudo cargar el panel.'))
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [])

  const kpis = useMemo(() => {
    if (!metrics) return []

    return [
      {
        label: 'Miembros totales',
        value: metrics.totalMembers,
        trend: 'Panorama general',
        detail: 'Base total registrada',
      },
      {
        label: 'Membresias activas',
        value: metrics.activeMemberships,
        trend: 'En curso',
        detail: 'Clientes con acceso vigente',
      },
      {
        label: 'Membresias vencidas',
        value: metrics.expiredMemberships,
        trend: 'Seguimiento',
        detail: 'Casos por recuperar',
      },
      {
        label: 'Ingresos totales',
        value: formatCurrency(metrics.totalIncome),
        trend: `${metrics.pendingPayments} pendientes`,
        detail: `${metrics.classesToday} clases hoy`,
      },
    ]
  }, [metrics])

  if (loading) {
    return (
      <div className="panel-surface py-20">
        <Spinner label="Cargando panel..." />
      </div>
    )
  }

  if (error) {
    return (
      <EmptyState
        title="No se pudo cargar el panel"
        description={error}
        action={
          <Button variant="accent" onClick={() => window.location.reload()}>
            Reintentar
          </Button>
        }
      />
    )
  }

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden p-0">
        <div className="grid gap-6 bg-[linear-gradient(135deg,#020617_0%,#0f172a_45%,#0d9488_140%)] px-6 py-6 text-white lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-brand-200">
              Resumen ejecutivo
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold tracking-tight">
              Ritmo diario del gimnasio, cobranza y actividad del equipo en una sola vista.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
              Visualiza ingresos, ocupacion, altas y alertas operativas para reaccionar
              rapido durante el dia.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button
                variant="accent"
                icon={CalendarClock}
                onClick={() => navigate('/app/classes?create=1')}
              >
                Programar clase
              </Button>
              <Button
                variant="secondary"
                icon={UserPlus}
                className="border-white/15 bg-white/10 text-white hover:bg-white/20"
                onClick={() => navigate('/app/members?create=1')}
              >
                Agregar miembro
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ['Ocupacion media', '88%'],
              ['Cobranza al dia', `${metrics.pendingPayments} casos`],
              ['Clases del dia', metrics.classesToday],
              ['Clientes vigentes', metrics.activeMemberships],
            ].map(([label, value]) => (
              <div key={label} className="rounded-[28px] border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
                <p className="text-sm text-slate-300">{label}</p>
                <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map((item) => (
          <KpiCard key={item.label} item={item} />
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="space-y-6">
          <RevenueChart
            data={revenueData.length ? revenueData : [{ name: 'Sin datos', revenue: 0, members: 0 }]}
          />
          <AttendanceChart
            data={attendanceData.length ? attendanceData : [{ name: 'Sin datos', bookings: 0, capacity: 0 }]}
          />
          <RecentActivity items={recentActivity} />
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-600">
                  Pagos recientes
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-slate-950">
                  Cobranza activa
                </h3>
              </div>
              <CreditCard className="text-brand-500" size={20} />
            </div>
            <div className="mt-6 space-y-4">
              {recentPayments.map((payment) => (
                <div key={payment.id} className="rounded-[24px] bg-slate-50 px-4 py-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-slate-900">
                      {payment.member.firstName} {payment.member.lastName}
                    </p>
                    <span className="text-sm font-semibold text-slate-950">
                      {formatCurrency(payment.amount)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-500">
                    {formatStatusLabel(payment.status)} · {formatDate(payment.paymentDate)}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-600">
                  Altas recientes
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-slate-950">
                  Miembros nuevos
                </h3>
              </div>
              <UserPlus className="text-brand-500" size={20} />
            </div>
            <div className="mt-6 space-y-4">
              {recentMembers.map((member) => (
                <div key={member.id} className="rounded-[24px] bg-slate-50 px-4 py-4">
                  <p className="font-semibold text-slate-900">
                    {member.firstName} {member.lastName}
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    {member.email} · {formatStatusLabel(member.status)}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
