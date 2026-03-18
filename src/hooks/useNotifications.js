import { useEffect, useMemo, useState } from 'react'
import { getClasses } from '../services/classService'
import { getDashboardMetrics } from '../services/dashboardService'
import { getMembers } from '../services/memberService'
import { getMemberships } from '../services/membershipService'
import { getPayments } from '../services/paymentService'

function isWithinDays(dateValue, days) {
  const currentDate = new Date()
  const targetDate = new Date(dateValue)
  const differenceInMs = targetDate.getTime() - currentDate.getTime()
  const differenceInDays = differenceInMs / (1000 * 60 * 60 * 24)

  return differenceInDays >= 0 && differenceInDays <= days
}

function useNotifications() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [seenIds, setSeenIds] = useState([])

  useEffect(() => {
    let ignore = false

    async function loadNotifications() {
      setLoading(true)

      try {
        const [metrics, paymentsResponse, membershipsResponse, classesResponse, membersResponse] =
          await Promise.all([
            getDashboardMetrics(),
            getPayments({ limit: 5, status: 'PENDING' }),
            getMemberships({ limit: 20 }),
            getClasses({ limit: 12 }),
            getMembers({ limit: 10, status: 'LEAD' }),
          ])

        if (ignore) return

        const expiringMemberships = membershipsResponse.items.filter((membership) =>
          isWithinDays(membership.endDate, 7),
        )

        const todaysClasses = classesResponse.items.filter((gymClass) => {
          const today = new Date()
          const classDate = new Date(gymClass.date)
          return classDate.toDateString() === today.toDateString()
        })

        const nextNotifications = [
          metrics.pendingPayments
            ? {
                id: 'pending-payments',
                title: `${metrics.pendingPayments} pagos requieren seguimiento`,
                description: 'Revisa cobros pendientes y contacta a los clientes con saldo por regularizar.',
                href: '/app/payments',
                tone: 'warning',
              }
            : null,
          todaysClasses.length
            ? {
                id: 'classes-today',
                title: `${todaysClasses.length} clases programadas hoy`,
                description: 'Confirma cupos, entrenadores y ocupacion antes del siguiente bloque horario.',
                href: '/app/classes',
                tone: 'info',
              }
            : null,
          expiringMemberships.length
            ? {
                id: 'memberships-expiring',
                title: `${expiringMemberships.length} membresias por renovar`,
                description: 'Hay clientes con vigencia cercana al vencimiento durante los proximos 7 dias.',
                href: '/app/memberships',
                tone: 'warning',
              }
            : null,
          membersResponse.items.length
            ? {
                id: 'new-leads',
                title: `${membersResponse.items.length} leads en seguimiento`,
                description: 'Haz seguimiento comercial a los registros recientes para acelerar conversiones.',
                href: '/app/members?status=LEAD',
                tone: 'success',
              }
            : null,
        ].filter(Boolean)

        setNotifications(nextNotifications)
      } catch {
        if (!ignore) {
          setNotifications([])
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadNotifications()

    return () => {
      ignore = true
    }
  }, [])

  const unreadCount = useMemo(
    () => notifications.filter((notification) => !seenIds.includes(notification.id)).length,
    [notifications, seenIds],
  )

  const markAllAsRead = () => {
    setSeenIds(notifications.map((notification) => notification.id))
  }

  return {
    notifications,
    loading,
    unreadCount,
    markAllAsRead,
  }
}

export default useNotifications
