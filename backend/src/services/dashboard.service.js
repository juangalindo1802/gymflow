import { prisma } from '../config/prisma.js'

export async function getDashboardMetrics() {
  const today = new Date()
  const startOfDay = new Date(today)
  startOfDay.setHours(0, 0, 0, 0)
  const endOfDay = new Date(today)
  endOfDay.setHours(23, 59, 59, 999)

  const [
    totalMembers,
    activeMemberships,
    expiredMemberships,
    incomeAggregate,
    pendingPayments,
    classesToday,
  ] = await Promise.all([
    prisma.member.count(),
    prisma.membership.count({ where: { status: 'ACTIVE' } }),
    prisma.membership.count({ where: { status: 'EXPIRED' } }),
    prisma.payment.aggregate({
      _sum: { amount: true },
      where: { status: 'PAID' },
    }),
    prisma.payment.count({ where: { status: 'PENDING' } }),
    prisma.gymClass.count({
      where: {
        date: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
    }),
  ])

  return {
    totalMembers,
    activeMemberships,
    expiredMemberships,
    totalIncome: incomeAggregate._sum.amount || 0,
    pendingPayments,
    classesToday,
  }
}
