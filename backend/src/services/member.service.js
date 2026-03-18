import { prisma } from '../config/prisma.js'
import { ApiError } from '../utils/ApiError.js'
import { pickFields } from '../utils/pick.js'
import { createPaginatedResponse, getPagination } from '../utils/query.js'

function buildMemberWhere(query) {
  const where = {}

  if (query.status) {
    where.status = query.status
  }

  if (query.search) {
    where.OR = [
      { firstName: { contains: query.search, mode: 'insensitive' } },
      { lastName: { contains: query.search, mode: 'insensitive' } },
      { email: { contains: query.search, mode: 'insensitive' } },
      { phone: { contains: query.search, mode: 'insensitive' } },
    ]
  }

  return where
}

export async function listMembers(query) {
  const { page, limit, skip } = getPagination(query)
  const where = buildMemberWhere(query)

  const [items, total] = await Promise.all([
    prisma.member.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        memberships: {
          include: {
            plan: true,
          },
        },
      },
    }),
    prisma.member.count({ where }),
  ])

  return createPaginatedResponse({ items, total, page, limit })
}

export async function getMemberById(id) {
  const member = await prisma.member.findUnique({
    where: { id },
    include: {
      memberships: {
        include: { plan: true },
      },
      payments: true,
      reservations: {
        include: { gymClass: true },
      },
    },
  })

  if (!member) {
    throw new ApiError(404, 'Member not found')
  }

  return member
}

export async function createMember(payload) {
  return prisma.member.create({
    data: pickFields(payload, [
      'firstName',
      'lastName',
      'email',
      'phone',
      'birthDate',
      'gender',
      'address',
      'emergencyContactName',
      'emergencyContactPhone',
      'status',
      'joinedAt',
      'notes',
    ]),
  })
}

export async function updateMember(id, payload) {
  await getMemberById(id)
  return prisma.member.update({
    where: { id },
    data: pickFields(payload, [
      'firstName',
      'lastName',
      'email',
      'phone',
      'birthDate',
      'gender',
      'address',
      'emergencyContactName',
      'emergencyContactPhone',
      'status',
      'joinedAt',
      'notes',
    ]),
  })
}

export async function deleteMember(id) {
  await getMemberById(id)
  await prisma.member.delete({ where: { id } })
}
