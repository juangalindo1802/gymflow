import { prisma } from '../config/prisma.js'
import { ApiError } from '../utils/ApiError.js'
import { pickFields } from '../utils/pick.js'
import { createPaginatedResponse, getPagination } from '../utils/query.js'

function buildMembershipWhere(query) {
  const where = {}

  if (query.status) {
    where.status = query.status
  }

  if (query.memberId) {
    where.memberId = query.memberId
  }

  if (query.planId) {
    where.planId = query.planId
  }

  return where
}

async function ensureMemberAndPlan(memberId, planId) {
  const [member, plan] = await Promise.all([
    prisma.member.findUnique({ where: { id: memberId } }),
    prisma.membershipPlan.findUnique({ where: { id: planId } }),
  ])

  if (!member) {
    throw new ApiError(404, 'Member not found')
  }

  if (!plan) {
    throw new ApiError(404, 'Membership plan not found')
  }
}

export async function listMemberships(query) {
  const { page, limit, skip } = getPagination(query)
  const where = buildMembershipWhere(query)

  const [items, total] = await Promise.all([
    prisma.membership.findMany({
      where,
      skip,
      take: limit,
      orderBy: { startDate: 'desc' },
      include: {
        member: true,
        plan: true,
        payments: true,
      },
    }),
    prisma.membership.count({ where }),
  ])

  return createPaginatedResponse({ items, total, page, limit })
}

export async function getMembershipById(id) {
  const membership = await prisma.membership.findUnique({
    where: { id },
    include: {
      member: true,
      plan: true,
      payments: true,
    },
  })

  if (!membership) {
    throw new ApiError(404, 'Membership not found')
  }

  return membership
}

export async function createMembership(payload) {
  await ensureMemberAndPlan(payload.memberId, payload.planId)
  return prisma.membership.create({
    data: pickFields(payload, ['memberId', 'planId', 'startDate', 'endDate', 'status']),
  })
}

export async function updateMembership(id, payload) {
  await getMembershipById(id)

  if (payload.memberId && payload.planId) {
    await ensureMemberAndPlan(payload.memberId, payload.planId)
  }

  return prisma.membership.update({
    where: { id },
    data: pickFields(payload, ['memberId', 'planId', 'startDate', 'endDate', 'status']),
  })
}

export async function deleteMembership(id) {
  await getMembershipById(id)
  await prisma.membership.delete({ where: { id } })
}
