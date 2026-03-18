import { prisma } from '../config/prisma.js'
import { ApiError } from '../utils/ApiError.js'
import { createPaginatedResponse, getPagination } from '../utils/query.js'

function buildReservationWhere(query) {
  const where = {}

  if (query.status) {
    where.status = query.status
  }

  if (query.classId) {
    where.classId = query.classId
  }

  if (query.memberId) {
    where.memberId = query.memberId
  }

  return where
}

async function ensureClassAndMember(classId, memberId) {
  const [gymClass, member] = await Promise.all([
    prisma.gymClass.findUnique({ where: { id: classId } }),
    prisma.member.findUnique({ where: { id: memberId } }),
  ])

  if (!gymClass) {
    throw new ApiError(404, 'Class not found')
  }

  if (!member) {
    throw new ApiError(404, 'Member not found')
  }

  return gymClass
}

async function syncClassEnrollment(tx, gymClassId, delta) {
  const gymClass = await tx.gymClass.findUnique({ where: { id: gymClassId } })
  const nextCount = Math.max((gymClass?.enrolledCount || 0) + delta, 0)

  if (nextCount > (gymClass?.capacity || 0)) {
    throw new ApiError(400, 'Class capacity has been reached')
  }

  return tx.gymClass.update({
    where: { id: gymClassId },
    data: {
      enrolledCount: nextCount,
      status: nextCount >= (gymClass?.capacity || 0) ? 'FULL' : 'SCHEDULED',
    },
  })
}

export async function listReservations(query) {
  const { page, limit, skip } = getPagination(query)
  const where = buildReservationWhere(query)

  const [items, total] = await Promise.all([
    prisma.classReservation.findMany({
      where,
      skip,
      take: limit,
      orderBy: { reservationDate: 'desc' },
      include: {
        member: true,
        gymClass: true,
      },
    }),
    prisma.classReservation.count({ where }),
  ])

  return createPaginatedResponse({ items, total, page, limit })
}

export async function getReservationById(id) {
  const reservation = await prisma.classReservation.findUnique({
    where: { id },
    include: {
      member: true,
      gymClass: true,
    },
  })

  if (!reservation) {
    throw new ApiError(404, 'Reservation not found')
  }

  return reservation
}

export async function createReservation(payload) {
  const gymClass = await ensureClassAndMember(payload.classId, payload.memberId)
  const nextStatus = payload.status || 'CONFIRMED'

  if (gymClass.enrolledCount >= gymClass.capacity) {
    throw new ApiError(400, 'Class capacity has been reached')
  }

  return prisma.$transaction(async (tx) => {
    const reservation = await tx.classReservation.create({
      data: {
        ...payload,
        status: nextStatus,
      },
      include: {
        member: true,
        gymClass: true,
      },
    })

    if (nextStatus === 'CONFIRMED') {
      await syncClassEnrollment(tx, payload.classId, 1)
    }

    return reservation
  })
}

export async function updateReservation(id, payload) {
  const currentReservation = await getReservationById(id)

  return prisma.$transaction(async (tx) => {
    const nextClassId = payload.classId || currentReservation.classId
    const nextMemberId = payload.memberId || currentReservation.memberId

    if (payload.classId || payload.memberId) {
      await ensureClassAndMember(nextClassId, nextMemberId)
    }

    const updatedReservation = await tx.classReservation.update({
      where: { id },
      data: payload,
      include: {
        member: true,
        gymClass: true,
      },
    })

    const wasConfirmed = currentReservation.status === 'CONFIRMED'
    const isConfirmed = updatedReservation.status === 'CONFIRMED'
    const movedClass = currentReservation.classId !== updatedReservation.classId

    if (movedClass && wasConfirmed) {
      await syncClassEnrollment(tx, currentReservation.classId, -1)
    }

    if (movedClass && isConfirmed) {
      await syncClassEnrollment(tx, updatedReservation.classId, 1)
    } else if (wasConfirmed !== isConfirmed) {
      await syncClassEnrollment(tx, updatedReservation.classId, isConfirmed ? 1 : -1)
    }

    return updatedReservation
  })
}

export async function deleteReservation(id) {
  const reservation = await getReservationById(id)

  await prisma.$transaction(async (tx) => {
    await tx.classReservation.delete({ where: { id } })

    if (reservation.status === 'CONFIRMED') {
      await syncClassEnrollment(tx, reservation.classId, -1)
    }
  })
}
