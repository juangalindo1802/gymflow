import { prisma } from '../config/prisma.js'
import { ApiError } from '../utils/ApiError.js'
import { pickFields } from '../utils/pick.js'
import { createPaginatedResponse, getPagination } from '../utils/query.js'

function buildPaymentWhere(query) {
  const where = {}

  if (query.status) {
    where.status = query.status
  }

  if (query.memberId) {
    where.memberId = query.memberId
  }

  if (query.paymentMethod) {
    where.paymentMethod = query.paymentMethod
  }

  if (query.search) {
    where.OR = [
      { reference: { contains: query.search, mode: 'insensitive' } },
      {
        member: {
          OR: [
            { firstName: { contains: query.search, mode: 'insensitive' } },
            { lastName: { contains: query.search, mode: 'insensitive' } },
            { email: { contains: query.search, mode: 'insensitive' } },
          ],
        },
      },
    ]
  }

  return where
}

async function ensurePaymentRelations(memberId, membershipId) {
  const member = await prisma.member.findUnique({ where: { id: memberId } })

  if (!member) {
    throw new ApiError(404, 'Member not found')
  }

  if (membershipId) {
    const membership = await prisma.membership.findUnique({
      where: { id: membershipId },
    })

    if (!membership) {
      throw new ApiError(404, 'Membership not found')
    }
  }
}

export async function listPayments(query) {
  const { page, limit, skip } = getPagination(query)
  const where = buildPaymentWhere(query)

  const [items, total] = await Promise.all([
    prisma.payment.findMany({
      where,
      skip,
      take: limit,
      orderBy: { paymentDate: 'desc' },
      include: {
        member: true,
        membership: {
          include: { plan: true },
        },
      },
    }),
    prisma.payment.count({ where }),
  ])

  return createPaginatedResponse({ items, total, page, limit })
}

export async function getPaymentById(id) {
  const payment = await prisma.payment.findUnique({
    where: { id },
    include: {
      member: true,
      membership: {
        include: { plan: true },
      },
    },
  })

  if (!payment) {
    throw new ApiError(404, 'Payment not found')
  }

  return payment
}

export async function createPayment(payload) {
  await ensurePaymentRelations(payload.memberId, payload.membershipId)
  return prisma.payment.create({
    data: pickFields(payload, [
      'memberId',
      'membershipId',
      'amount',
      'paymentDate',
      'paymentMethod',
      'status',
      'reference',
      'notes',
    ]),
  })
}

export async function updatePayment(id, payload) {
  await getPaymentById(id)

  if (payload.memberId || payload.membershipId) {
    const currentPayment = await getPaymentById(id)
    await ensurePaymentRelations(
      payload.memberId || currentPayment.memberId,
      payload.membershipId || currentPayment.membershipId,
    )
  }

  return prisma.payment.update({
    where: { id },
    data: pickFields(payload, [
      'memberId',
      'membershipId',
      'amount',
      'paymentDate',
      'paymentMethod',
      'status',
      'reference',
      'notes',
    ]),
  })
}

export async function deletePayment(id) {
  await getPaymentById(id)
  await prisma.payment.delete({ where: { id } })
}
