import { prisma } from '../config/prisma.js'
import { ApiError } from '../utils/ApiError.js'
import { pickFields } from '../utils/pick.js'
import { createPaginatedResponse, getPagination } from '../utils/query.js'

function buildClassWhere(query) {
  const where = {}

  if (query.status) {
    where.status = query.status
  }

  if (query.date) {
    const date = new Date(query.date)
    const start = new Date(date.setHours(0, 0, 0, 0))
    const end = new Date(start)
    end.setDate(end.getDate() + 1)
    where.date = {
      gte: start,
      lt: end,
    }
  }

  if (query.search) {
    where.OR = [
      { title: { contains: query.search, mode: 'insensitive' } },
      { trainerName: { contains: query.search, mode: 'insensitive' } },
    ]
  }

  return where
}

function normalizeClassStatus(payload, currentEnrolledCount = 0) {
  const enrolledCount =
    payload.enrolledCount !== undefined ? payload.enrolledCount : currentEnrolledCount

  if (payload.capacity !== undefined && payload.capacity < enrolledCount) {
    throw new ApiError(400, 'Capacity cannot be lower than enrolled count')
  }

  if ((payload.capacity || 0) > 0 && enrolledCount >= payload.capacity) {
    return 'FULL'
  }

  return payload.status
}

export async function listClasses(query) {
  const { page, limit, skip } = getPagination(query)
  const where = buildClassWhere(query)

  const [items, total] = await Promise.all([
    prisma.gymClass.findMany({
      where,
      skip,
      take: limit,
      orderBy: [{ date: 'asc' }, { startTime: 'asc' }],
      include: {
        reservations: {
          include: { member: true },
        },
      },
    }),
    prisma.gymClass.count({ where }),
  ])

  return createPaginatedResponse({ items, total, page, limit })
}

export async function getClassById(id) {
  const gymClass = await prisma.gymClass.findUnique({
    where: { id },
    include: {
      reservations: {
        include: { member: true },
      },
    },
  })

  if (!gymClass) {
    throw new ApiError(404, 'Class not found')
  }

  return gymClass
}

export async function createClass(payload) {
  const status = normalizeClassStatus(payload)
  return prisma.gymClass.create({
    data: {
      ...pickFields(payload, [
        'title',
        'description',
        'trainerName',
        'date',
        'startTime',
        'endTime',
        'capacity',
        'enrolledCount',
      ]),
      status,
    },
  })
}

export async function updateClass(id, payload) {
  const currentClass = await getClassById(id)
  const status = normalizeClassStatus(
    payload,
    payload.enrolledCount ?? currentClass.enrolledCount,
  )

  return prisma.gymClass.update({
    where: { id },
    data: {
      ...pickFields(payload, [
        'title',
        'description',
        'trainerName',
        'date',
        'startTime',
        'endTime',
        'capacity',
        'enrolledCount',
      ]),
      status,
    },
  })
}

export async function deleteClass(id) {
  await getClassById(id)
  await prisma.gymClass.delete({ where: { id } })
}
