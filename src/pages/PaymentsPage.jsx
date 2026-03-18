import { PencilLine, Plus, Search, Trash2 } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ConfirmModal from '../components/forms/ConfirmModal'
import ResourceFormModal from '../components/forms/ResourceFormModal'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import EmptyState from '../components/ui/EmptyState'
import Input from '../components/ui/Input'
import Spinner from '../components/ui/Spinner'
import { useToast } from '../hooks/useToast'
import { getMembers } from '../services/memberService'
import { getMemberships } from '../services/membershipService'
import {
  createPayment,
  deletePayment,
  getPayments,
  updatePayment,
} from '../services/paymentService'
import { formatCurrency, formatDate, formatStatusLabel, getBadgeTone } from '../utils/format'
import { getErrorMessage } from '../utils/http'

function PaymentsPage() {
  const toast = useToast()
  const [searchParams, setSearchParams] = useSearchParams()
  const [payments, setPayments] = useState([])
  const [members, setMembers] = useState([])
  const [memberships, setMemberships] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState(() => searchParams.get('search') || '')
  const [editing, setEditing] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [submitting, setSubmitting] = useState(false)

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
        name: 'membershipId',
        label: 'Membresia',
        type: 'select',
        options: memberships.map((membership) => ({
          value: membership.id,
          label: `${membership.member.firstName} - ${membership.plan.name}`,
        })),
      },
      { name: 'amount', label: 'Monto', type: 'number' },
      { name: 'paymentDate', label: 'Fecha pago', type: 'date' },
      {
        name: 'paymentMethod',
        label: 'Metodo',
        type: 'select',
        options: ['CASH', 'CARD', 'TRANSFER', 'YAPE', 'PLIN'].map((method) => ({
          value: method,
          label: formatStatusLabel(method),
        })),
      },
      {
        name: 'status',
        label: 'Estado',
        type: 'select',
        options: ['PAID', 'PENDING', 'FAILED', 'REFUNDED'].map((status) => ({
          value: status,
          label: formatStatusLabel(status),
        })),
      },
      { name: 'reference', label: 'Referencia' },
      { name: 'notes', label: 'Notas', type: 'textarea', colSpan: 2 },
    ],
    [members, memberships],
  )

  const initialValues = editing
    ? {
        memberId: editing.memberId,
        amount: Number(editing.amount),
        paymentDate: editing.paymentDate.slice(0, 10),
        membershipId: editing.membershipId || '',
        paymentMethod: editing.paymentMethod,
        status: editing.status,
        reference: editing.reference || '',
        notes: editing.notes || '',
      }
    : {
        memberId: '',
        membershipId: '',
        amount: '',
        paymentDate: '',
        paymentMethod: 'CARD',
        status: 'PAID',
        reference: '',
        notes: '',
      }

  const loadData = useCallback(async () => {
    try {
      const [paymentsResponse, membersResponse, membershipsResponse] = await Promise.all([
        getPayments({ limit: 100, search: search || undefined }),
        getMembers({ limit: 100 }),
        getMemberships({ limit: 100 }),
      ])
      setPayments(paymentsResponse.items)
      setMembers(membersResponse.items)
      setMemberships(membershipsResponse.items)
      setError('')
    } catch (loadError) {
      setError(getErrorMessage(loadError, 'No se pudieron cargar los pagos.'))
    } finally {
      setLoading(false)
    }
  }, [search])

  useEffect(() => {
    loadData()
  }, [loadData])

  useEffect(() => {
    const nextParams = new URLSearchParams()

    if (search) {
      nextParams.set('search', search)
    } else {
      nextParams.delete('search')
    }

    setSearchParams(nextParams, { replace: true })
  }, [search, setSearchParams])

  const handleSubmit = async (values) => {
    setSubmitting(true)
    try {
      const payload = {
        memberId: values.memberId,
        membershipId: values.membershipId || null,
        amount: Number(values.amount),
        paymentDate: new Date(values.paymentDate).toISOString(),
        paymentMethod: values.paymentMethod,
        status: values.status,
        reference: values.reference || null,
        notes: values.notes || null,
      }

      if (editing) {
        await updatePayment(editing.id, payload)
        toast.success('Pago actualizado')
      } else {
        await createPayment(payload)
        toast.success('Pago registrado')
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
      await deletePayment(deleteTarget.id)
      toast.success('Pago eliminado')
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
        <Spinner label="Cargando pagos..." />
      </div>
    )
  }

  if (error) {
    return (
      <EmptyState
        title="No se pudieron cargar los pagos"
        description={error}
        action={<Button onClick={loadData}>Reintentar</Button>}
      />
    )
  }

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar por referencia o miembro..."
              className="pl-11"
            />
          </div>
          <Button variant="accent" icon={Plus} onClick={() => { setEditing(null); setModalOpen(true) }}>
            Registrar pago
          </Button>
        </div>
      </Card>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr className="text-left text-xs uppercase tracking-[0.28em] text-slate-500">
                <th className="px-6 py-4">Pago</th>
                <th className="px-6 py-4">Plan</th>
                <th className="px-6 py-4">Monto</th>
                <th className="px-6 py-4">Metodo</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {payments.map((payment) => (
                <tr key={payment.id} className="hover:bg-slate-50/80">
                  <td className="px-6 py-5">
                    <p className="font-semibold text-slate-950">
                      {payment.member.firstName} {payment.member.lastName}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      {payment.reference || 'Sin referencia'} · {formatDate(payment.paymentDate)}
                    </p>
                  </td>
                  <td className="px-6 py-5 text-sm text-slate-600">
                    {payment.membership?.plan?.name || 'Sin membresia'}
                  </td>
                  <td className="px-6 py-5 text-sm font-semibold text-slate-900">
                    {formatCurrency(payment.amount)}
                  </td>
                  <td className="px-6 py-5 text-sm text-slate-600">
                    {formatStatusLabel(payment.paymentMethod)}
                  </td>
                  <td className="px-6 py-5">
                    <Badge tone={getBadgeTone(payment.status)}>
                      {formatStatusLabel(payment.status)}
                    </Badge>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => { setEditing(payment); setModalOpen(true) }} className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:border-brand-200 hover:text-brand-700">
                        <PencilLine size={16} />
                      </button>
                      <button type="button" onClick={() => setDeleteTarget(payment)} className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:border-rose-200 hover:text-rose-700">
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
          title={editing ? 'Editar pago' : 'Registrar pago'}
          description="Registra el cobro y manten el historial financiero del cliente siempre al dia."
          fields={fields}
          initialValues={initialValues}
          submitLabel={editing ? 'Guardar cambios' : 'Registrar pago'}
          onClose={() => { setModalOpen(false); setEditing(null) }}
          onSubmit={handleSubmit}
          loading={submitting}
        />
      ) : null}

      {deleteTarget ? (
        <ConfirmModal
          title="Eliminar pago"
          description={`Se eliminara el pago ${deleteTarget.reference || deleteTarget.id}.`}
          confirmLabel="Eliminar"
          onClose={() => setDeleteTarget(null)}
          onConfirm={handleDelete}
          loading={submitting}
        />
      ) : null}
    </div>
  )
}

export default PaymentsPage
