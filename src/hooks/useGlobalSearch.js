import { useEffect, useMemo, useState } from 'react'
import { getClasses } from '../services/classService'
import { getMembers } from '../services/memberService'
import { getPayments } from '../services/paymentService'
import { getPlans } from '../services/planService'
import useDebouncedValue from './useDebouncedValue'

function normalizeItems(items, mapItem) {
  return items.map(mapItem)
}

function useGlobalSearch(query) {
  const debouncedQuery = useDebouncedValue(query, 260)
  const [results, setResults] = useState({
    members: [],
    payments: [],
    classes: [],
    plans: [],
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let ignore = false

    async function loadResults() {
      if (!debouncedQuery || debouncedQuery.trim().length < 2) {
        setResults({ members: [], payments: [], classes: [], plans: [] })
        return
      }

      setLoading(true)

      try {
        const [membersResponse, paymentsResponse, classesResponse, plansResponse] =
          await Promise.all([
            getMembers({ search: debouncedQuery, limit: 4 }),
            getPayments({ search: debouncedQuery, limit: 4 }),
            getClasses({ search: debouncedQuery, limit: 4 }),
            getPlans({ search: debouncedQuery, limit: 4 }),
          ])

        if (ignore) return

        setResults({
          members: normalizeItems(membersResponse.items, (member) => ({
            id: member.id,
            title: `${member.firstName} ${member.lastName}`,
            description: member.email,
            meta: member.status,
            href: `/app/members?search=${encodeURIComponent(debouncedQuery)}`,
          })),
          payments: normalizeItems(paymentsResponse.items, (payment) => ({
            id: payment.id,
            title: payment.reference || `${payment.member.firstName} ${payment.member.lastName}`,
            description: `${payment.member.firstName} ${payment.member.lastName}`,
            meta: payment.status,
            href: `/app/payments?search=${encodeURIComponent(debouncedQuery)}`,
          })),
          classes: normalizeItems(classesResponse.items, (gymClass) => ({
            id: gymClass.id,
            title: gymClass.title,
            description: gymClass.trainerName,
            meta: gymClass.status,
            href: `/app/classes?search=${encodeURIComponent(debouncedQuery)}`,
          })),
          plans: normalizeItems(plansResponse.items, (plan) => ({
            id: plan.id,
            title: plan.name,
            description: plan.description,
            meta: plan.isActive ? 'Activo' : 'Inactivo',
            href: `/app/plans?search=${encodeURIComponent(debouncedQuery)}`,
          })),
        })
      } catch {
        if (!ignore) {
          setResults({ members: [], payments: [], classes: [], plans: [] })
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadResults()

    return () => {
      ignore = true
    }
  }, [debouncedQuery])

  const totalResults = useMemo(
    () =>
      results.members.length +
      results.payments.length +
      results.classes.length +
      results.plans.length,
    [results],
  )

  return {
    query: debouncedQuery,
    results,
    totalResults,
    loading,
  }
}

export default useGlobalSearch
