import { PencilLine, Plus, Trash2 } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import EmptyState from '../components/ui/EmptyState'
import Spinner from '../components/ui/Spinner'
import ResourceFormModal from '../components/forms/ResourceFormModal'
import ConfirmModal from '../components/forms/ConfirmModal'
import { useToast } from '../hooks/useToast'
import { getMembers } from '../services/memberService'
import {
  createMembership,
  deleteMembership,
  getMemberships,
  updateMembership,
} from '../services/membershipService'
import { getPlans } from '../services/planService'
import { formatDate, formatStatusLabel, getBadgeTone } from '../utils/format'
import { getErrorMessage } from '../utils/http'

function MembershipsPage() {
  const toast = useToast()
  const [memberships, setMemberships] = useState([])
  const [members, setMembers] = useState([])
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [editing, setEditing] = useState(null)

  const loadData = async () => {
    try {
      const [membershipsResponse, membersResponse, plansResponse] = await Promise.all([
        getMemberships({ limit: 100 }),
        getMembers({ limit: 100 }),
        getPlans({ limit: 100 }),
      ])
      setMemberships(membershipsResponse.items)
      setMembers(membersResponse.items)
      setPlans(plansResponse.items)
      setError('')
    } catch (loadError) {
      setError(getErrorMessage(loadError, 'No se pudieron cargar las membresias.'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const fields = useMemo(
    () => [
      {
        name: 'memberId',
        label: 'Miembro',
        type: 'select',
        options: members.map((member) => ({
          value: member.id,
          label: `${member.firstName} ${member.lastName}`,
        })),
      },
      {
        name: 'planId',
        label: 'Plan',
        type: 'select',
        options: plans.map((plan) => ({
          value: plan.id,
          label: plan.name,
        })),
      },
      { name: 'startDate', label: 'Fecha inicio', type: 'date' },
      { name: 'endDate', label: 'Fecha fin', type: 'date' },
      {
        name: 'status',
        label: 'Estado',
        type: 'select',
        options: ['ACTIVE', 'PENDING', 'EXPIRED', 'CANCELLED'].map((status) => ({
          value: status,
          label: formatStatusLabel(status),
        })),
      },
    ],
    [members, plans],
  )

  const initialValues = editing
    ? {
        memberId: editing.memberId,
        planId: editing.planId,
        startDate: editing.startDate.slice(0, 10),
        endDate: editing.endDate.slice(0, 10),
        status: editing.status,
      }
    : {
        memberId: '',
        planId: '',
        startDate: '',
        endDate: '',
        status: 'ACTIVE',
      }

  const handleSubmit = async (values) => {
    setSubmitting(true)
    try {
      const payload = {
        ...values,
        startDate: new Date(values.startDate).toISOString(),
        endDate: new Date(values.endDate).toISOString(),
      }

      if (editing) {
        await updateMembership(editing.id, payload)
        toast.success('Membresia actualizada')
      } else {
        await createMembership(payload)
        toast.success('Membresia creada')
      }

      setModalOpen(false)
      setEditing(null)
      await loadData()
    } catch (submitError) {
      toast.error('No se pudo guardar', getErrorMessage(submitError))
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    setSubmitting(true)
    try {
      await deleteMembership(deleteTarget.id)
      toast.success('Membresia eliminada')
      setDeleteTarget(null)
      await loadData()
    } catch (deleteError) {
      toast.error('No se pudo eliminar', getErrorMessage(deleteError))
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="panel-surface py-20">
        <Spinner label="Cargando membresias..." />
      </div>
    )
  }

  if (error) {
    return (
      <EmptyState
        title="No se pudieron cargar las membresias"
        description={error}
        action={<Button onClick={loadData}>Reintentar</Button>}
      />
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl text-sm leading-6 text-slate-500">
          Gestiona altas, renovaciones y vencimientos con una lectura comercial clara.
        </p>
        <Button
          variant="accent"
          icon={Plus}
          onClick={() => {
            setEditing(null)
            setModalOpen(true)
          }}
        >
          Nueva membresia
        </Button>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr className="text-left text-xs uppercase tracking-[0.28em] text-slate-500">
                <th className="px-6 py-4">Miembro</th>
                <th className="px-6 py-4">Plan</th>
                <th className="px-6 py-4">Vigencia</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {memberships.map((membership) => (
                <tr key={membership.id} className="hover:bg-slate-50/80">
                  <td className="px-6 py-5">
                    <p className="font-semibold text-slate-950">
                      {membership.member.firstName} {membership.member.lastName}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">{membership.member.email}</p>
                  </td>
                  <td className="px-6 py-5 text-sm text-slate-700">{membership.plan.name}</td>
                  <td className="px-6 py-5 text-sm text-slate-600">
                    {formatDate(membership.startDate)} - {formatDate(membership.endDate)}
                  </td>
                  <td className="px-6 py-5">
                    <Badge tone={getBadgeTone(membership.status)}>
                      {formatStatusLabel(membership.status)}
                    </Badge>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditing(membership)
                          setModalOpen(true)
                        }}
                        className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:border-brand-200 hover:text-brand-700"
                      >
                        <PencilLine size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(membership)}
                        className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:border-rose-200 hover:text-rose-700"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {modalOpen ? (
        <ResourceFormModal
          title={editing ? 'Editar membresia' : 'Crear membresia'}
          description="Actualiza las fechas y el estado comercial del cliente."
          fields={fields}
          initialValues={initialValues}
          submitLabel={editing ? 'Guardar cambios' : 'Crear membresia'}
          onClose={() => {
            setModalOpen(false)
            setEditing(null)
          }}
          onSubmit={handleSubmit}
          loading={submitting}
        />
      ) : null}

      {deleteTarget ? (
        <ConfirmModal
          title="Eliminar membresia"
          description={`Se eliminara la membresia de ${deleteTarget.member.firstName} ${deleteTarget.member.lastName}.`}
          confirmLabel="Eliminar"
          onClose={() => setDeleteTarget(null)}
          onConfirm={handleDelete}
          loading={submitting}
        />
      ) : null}
    </div>
  )
}

export default MembershipsPage
