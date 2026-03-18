import { CopyPlus, PencilLine, Plus, Search, Trash2 } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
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
import {
  createPlan,
  deletePlan,
  getPlans,
  updatePlan,
} from '../services/planService'
import { formatCurrency, getBadgeTone } from '../utils/format'
import { getErrorMessage } from '../utils/http'

function PlansPage() {
  const toast = useToast()
  const [searchParams, setSearchParams] = useSearchParams()
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [search, setSearch] = useState(() => searchParams.get('search') || '')

  const fields = [
    { name: 'name', label: 'Nombre del plan' },
    { name: 'price', label: 'Precio', type: 'number' },
    { name: 'durationInDays', label: 'Duracion en dias', type: 'number' },
    {
      name: 'isActive',
      label: 'Activo',
      type: 'select',
      options: [
        { value: 'true', label: 'Activo' },
        { value: 'false', label: 'Inactivo' },
      ],
    },
    { name: 'description', label: 'Descripcion', type: 'textarea', colSpan: 2 },
    {
      name: 'featuresText',
      label: 'Beneficios (separados por coma)',
      type: 'textarea',
      colSpan: 2,
    },
  ]

  const initialValues = editing
    ? {
        ...editing,
        price: Number(editing.price),
        durationInDays: editing.durationInDays,
        isActive: String(editing.isActive),
        featuresText: editing.features.join(', '),
      }
    : {
        name: '',
        price: '',
        durationInDays: 30,
        isActive: 'true',
        description: '',
        featuresText: '',
      }

  const loadPlans = async () => {
    try {
      const response = await getPlans({ limit: 100, search: search || undefined })
      setPlans(response.items)
      setError('')
    } catch (loadError) {
      setError(getErrorMessage(loadError, 'No se pudieron cargar los planes.'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPlans()
  }, [search])

  useEffect(() => {
    const nextParams = new URLSearchParams()

    if (search) {
      nextParams.set('search', search)
    }

    setSearchParams(nextParams, { replace: true })
  }, [search, setSearchParams])

  const buildPayload = (values) => ({
    name: values.name,
    description: values.description,
    price: Number(values.price),
    durationInDays: Number(values.durationInDays),
    isActive: values.isActive === 'true',
    features: values.featuresText
      .split(',')
      .map((feature) => feature.trim())
      .filter(Boolean),
  })

  const planStats = useMemo(
    () => ({
      active: plans.filter((plan) => plan.isActive).length,
      inactive: plans.filter((plan) => !plan.isActive).length,
      memberships: plans.reduce((total, plan) => total + (plan._count?.memberships || 0), 0),
    }),
    [plans],
  )

  const handleSubmit = async (values) => {
    setSubmitting(true)
    try {
      const payload = buildPayload(values)

      if (editing) {
        await updatePlan(editing.id, payload)
        toast.success('Plan actualizado')
      } else {
        await createPlan(payload)
        toast.success('Plan creado')
      }

      setModalOpen(false)
      setEditing(null)
      await loadPlans()
    } catch (submitError) {
      toast.error('No se pudo guardar', getErrorMessage(submitError))
    } finally {
      setSubmitting(false)
    }
  }

  const handleDuplicate = async (plan) => {
    try {
      await createPlan({
        name: `${plan.name} Copy`,
        description: plan.description,
        price: Number(plan.price),
        durationInDays: plan.durationInDays,
        isActive: plan.isActive,
        features: plan.features,
      })
      toast.success('Plan duplicado')
      await loadPlans()
    } catch (duplicateError) {
      toast.error('No se pudo duplicar', getErrorMessage(duplicateError))
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    setSubmitting(true)
    try {
      await deletePlan(deleteTarget.id)
      toast.success('Plan eliminado')
      setDeleteTarget(null)
      await loadPlans()
    } catch (deleteError) {
      toast.error('No se pudo eliminar', getErrorMessage(deleteError))
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="panel-surface py-20">
        <Spinner label="Cargando planes..." />
      </div>
    )
  }

  if (error) {
    return (
      <EmptyState
        title="No se pudieron cargar los planes"
        description={error}
        action={<Button onClick={loadPlans}>Reintentar</Button>}
      />
    )
  }

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex-1">
            <p className="text-sm leading-6 text-slate-500">
              Ordena tu oferta comercial y define planes listos para venta, renovacion y seguimiento.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-[24px] bg-slate-50 px-4 py-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Activos</p>
                <p className="mt-2 text-2xl font-semibold text-slate-950">{planStats.active}</p>
              </div>
              <div className="rounded-[24px] bg-slate-50 px-4 py-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Inactivos</p>
                <p className="mt-2 text-2xl font-semibold text-slate-950">{planStats.inactive}</p>
              </div>
              <div className="rounded-[24px] bg-slate-50 px-4 py-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Membresias</p>
                <p className="mt-2 text-2xl font-semibold text-slate-950">{planStats.memberships}</p>
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col gap-3 xl:max-w-[430px]">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar por nombre o descripcion..."
                className="pl-11"
              />
            </div>
            <Button
              variant="accent"
              icon={Plus}
              onClick={() => {
                setEditing(null)
                setModalOpen(true)
              }}
            >
              Nuevo plan
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.id} className="overflow-hidden p-0">
            <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-brand-700 p-6 text-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-white/80">
                    {plan.durationInDays} dias
                  </p>
                  <h2 className="mt-4 font-display text-3xl font-semibold">{plan.name}</h2>
                </div>
                <Badge
                  tone={getBadgeTone(plan.isActive ? 'active' : 'inactive')}
                  className="bg-white/10 text-white ring-white/15"
                >
                  {plan.isActive ? 'Activo' : 'Inactivo'}
                </Badge>
              </div>
              <p className="mt-8 text-5xl font-bold">{formatCurrency(plan.price)}</p>
              <p className="mt-2 text-sm text-white/75">
                {plan._count?.memberships || 0} membresias asociadas
              </p>
            </div>
            <div className="p-6">
              <p className="text-sm leading-6 text-slate-600">{plan.description}</p>
              <div className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700"
                  >
                    {feature}
                  </div>
                ))}
              </div>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                <Button
                  variant="secondary"
                  icon={PencilLine}
                  onClick={() => {
                    setEditing(plan)
                    setModalOpen(true)
                  }}
                >
                  Editar
                </Button>
                <Button variant="subtle" icon={CopyPlus} onClick={() => handleDuplicate(plan)}>
                  Duplicar
                </Button>
                <Button
                  variant="subtle"
                  className="hover:bg-rose-50 hover:text-rose-700"
                  icon={Trash2}
                  onClick={() => setDeleteTarget(plan)}
                >
                  Eliminar
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {modalOpen ? (
        <ResourceFormModal
          title={editing ? 'Editar plan' : 'Crear plan'}
          description="Gestiona la oferta de membresias del gimnasio."
          fields={fields}
          initialValues={initialValues}
          submitLabel={editing ? 'Guardar cambios' : 'Crear plan'}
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
          title="Eliminar plan"
          description={`Se eliminara el plan ${deleteTarget.name}.`}
          confirmLabel="Eliminar"
          onClose={() => setDeleteTarget(null)}
          onConfirm={handleDelete}
          loading={submitting}
        />
      ) : null}
    </div>
  )
}

export default PlansPage
