import { prisma } from '../config/prisma.js'
import { ApiError } from '../utils/ApiError.js'
import { pickFields } from '../utils/pick.js'
import { createPaginatedResponse, getPagination } from '../utils/query.js'

function buildPlanWhere(query) {
  const where = {}

  if (query.search) {
    where.OR = [
      { name: { contains: query.search, mode: 'insensitive' } },
      { description: { contains: query.search, mode: 'insensitive' } },
    ]
  }

  if (query.isActive !== undefined) {
    where.isActive = query.isActive === 'true'
  }

  return where
}

export async function listPlans(query) {
  const { page, limit, skip } = getPagination(query)
  const where = buildPlanWhere(query)

  const [items, total] = await Promise.all([
    prisma.membershipPlan.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: { memberships: true },
        },
      },
    }),
    prisma.membershipPlan.count({ where }),
  ])

  return createPaginatedResponse({ items, total, page, limit })
}

export async function getPlanById(id) {
  const plan = await prisma.membershipPlan.findUnique({
    where: { id },
    include: {
      memberships: true,
    },
  })

  if (!plan) {
    throw new ApiError(404, 'Membership plan not found')
  }

  return plan
}

export async function createPlan(payload) {
  return prisma.membershipPlan.create({
    data: pickFields(payload, [
      'name',
      'description',
      'price',
      'durationInDays',
      'features',
      'isActive',
    ]),
  })
}

export async function updatePlan(id, payload) {
  await getPlanById(id)
  return prisma.membershipPlan.update({
    where: { id },
    data: pickFields(payload, [
      'name',
      'description',
      'price',
      'durationInDays',
      'features',
      'isActive',
    ]),
  })
}

export async function deletePlan(id) {
  await getPlanById(id)
  await prisma.membershipPlan.delete({ where: { id } })
}
