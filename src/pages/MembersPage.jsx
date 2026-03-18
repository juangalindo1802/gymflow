import {
  Eye,
  Filter,
  PencilLine,
  Search,
  Trash2,
  UserPlus,
} from 'lucide-react'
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
import {
  createMember,
  deleteMember,
  getMembers,
  updateMember,
} from '../services/memberService'
import { formatDate, formatStatusLabel, getBadgeTone } from '../utils/format'
import { getErrorMessage } from '../utils/http'

function MembersPage() {
  const toast = useToast()
  const [searchParams, setSearchParams] = useSearchParams()
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState(() => searchParams.get('search') || '')
  const [status, setStatus] = useState(() => searchParams.get('status') || '')
  const [editing, setEditing] = useState(null)
  const [viewing, setViewing] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const createQueryActive = searchParams.get('create') === '1'
  const modalOpen = createQueryActive || Boolean(editing)

  const fields = useMemo(
    () => [
      { name: 'firstName', label: 'Nombre' },
      { name: 'lastName', label: 'Apellido' },
      { name: 'email', label: 'Correo', type: 'email', colSpan: 2 },
      { name: 'phone', label: 'Telefono' },
      {
        name: 'gender',
        label: 'Genero',
        type: 'select',
        options: ['MALE', 'FEMALE', 'OTHER', 'PREFER_NOT_TO_SAY'].map((item) => ({
          value: item,
          label: formatStatusLabel(item),
        })),
      },
      {
        name: 'status',
        label: 'Estado',
        type: 'select',
        options: ['ACTIVE', 'INACTIVE', 'LEAD', 'BLOCKED'].map((item) => ({
          value: item,
          label: formatStatusLabel(item),
        })),
      },
      { name: 'birthDate', label: 'Fecha nacimiento', type: 'date' },
      { name: 'address', label: 'Direccion', colSpan: 2 },
      { name: 'emergencyContactName', label: 'Contacto emergencia' },
      { name: 'emergencyContactPhone', label: 'Telefono emergencia' },
      { name: 'notes', label: 'Notas', type: 'textarea', colSpan: 2 },
    ],
    [],
  )

  const initialValues = editing
    ? {
        firstName: editing.firstName || '',
        lastName: editing.lastName || '',
        email: editing.email || '',
        phone: editing.phone || '',
        gender: editing.gender || '',
        status: editing.status || 'ACTIVE',
        birthDate: editing.birthDate ? editing.birthDate.slice(0, 10) : '',
        address: editing.address || '',
        emergencyContactName: editing.emergencyContactName || '',
        emergencyContactPhone: editing.emergencyContactPhone || '',
        notes: editing.notes || '',
      }
    : {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        gender: '',
        status: 'ACTIVE',
        birthDate: '',
        address: '',
        emergencyContactName: '',
        emergencyContactPhone: '',
        notes: '',
      }

  const loadMembers = useCallback(async () => {
    try {
      const response = await getMembers({
        limit: 100,
        search: search || undefined,
        status: status || undefined,
      })
      setMembers(response.items)
      setError('')
    } catch (loadError) {
      setError(getErrorMessage(loadError, 'No se pudieron cargar los miembros.'))
    } finally {
      setLoading(false)
    }
  }, [search, status])

  useEffect(() => {
    loadMembers()
  }, [loadMembers])

  useEffect(() => {
    const nextParams = new URLSearchParams()

    if (createQueryActive) {
      nextParams.set('create', '1')
    }

    if (search) {
      nextParams.set('search', search)
    } else {
      nextParams.delete('search')
    }

    if (status) {
      nextParams.set('status', status)
    } else {
      nextParams.delete('status')
    }

    setSearchParams(nextParams, { replace: true })
  }, [createQueryActive, search, setSearchParams, status])

  const handleSubmit = async (values) => {
    setSubmitting(true)
    try {
      const payload = {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        phone: values.phone || undefined,
        gender: values.gender || undefined,
        status: values.status,
        birthDate: values.birthDate ? new Date(values.birthDate).toISOString() : undefined,
        address: values.address || undefined,
        emergencyContactName: values.emergencyContactName || undefined,
        emergencyContactPhone: values.emergencyContactPhone || undefined,
        notes: values.notes || undefined,
      }

      if (editing) {
        await updateMember(editing.id, payload)
        toast.success('Miembro actualizado')
      } else {
        await createMember(payload)
        toast.success('Miembro creado')
      }

      setEditing(null)
      const nextParams = new URLSearchParams(searchParams)
      nextParams.delete('create')
      setSearchParams(nextParams)
      await loadMembers()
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
      await deleteMember(deleteTarget.id)
      toast.success('Miembro eliminado')
      setDeleteTarget(null)
      await loadMembers()
    } catch (deleteError) {
      toast.error('No se pudo eliminar', getErrorMessage(deleteError))
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="panel-surface py-20">
        <Spinner label="Cargando miembros..." />
      </div>
    )
  }

  if (error) {
    return (
      <EmptyState
        title="No se pudieron cargar los miembros"
        description={error}
        action={<Button onClick={loadMembers}>Reintentar</Button>}
      />
    )
  }

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_220px] lg:w-2/3">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar por nombre, correo o telefono..."
                className="pl-11"
              />
            </div>
            <div className="relative">
              <Filter className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="h-full w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 pl-11 text-sm text-slate-700 outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
              >
                <option value="">Todos</option>
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
                <option value="LEAD">Lead</option>
                <option value="BLOCKED">Blocked</option>
              </select>
            </div>
          </div>
          <Button
            variant="accent"
            icon={UserPlus}
            onClick={() => setSearchParams({ create: '1' })}
          >
            Agregar miembro
          </Button>
        </div>
      </Card>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr className="text-left text-xs uppercase tracking-[0.28em] text-slate-500">
                <th className="px-6 py-4">Miembro</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4">Membresias</th>
                <th className="px-6 py-4">Pagos</th>
                <th className="px-6 py-4">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {members.map((member) => (
                <tr key={member.id} className="hover:bg-slate-50/80">
                  <td className="px-6 py-5">
                    <p className="font-semibold text-slate-950">
                      {member.firstName} {member.lastName}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">{member.email}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-400">
                      Alta {formatDate(member.joinedAt)}
                    </p>
                  </td>
                  <td className="px-6 py-5">
                    <Badge tone={getBadgeTone(member.status)}>
                      {formatStatusLabel(member.status)}
                    </Badge>
                  </td>
                  <td className="px-6 py-5 text-sm text-slate-600">
                    {member.memberships?.length || 0}
                  </td>
                  <td className="px-6 py-5 text-sm text-slate-600">
                    {member.memberships?.at(0)?.status
                      ? formatStatusLabel(member.memberships.at(0).status)
                      : 'Sin plan'}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setViewing(member)}
                        className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:border-brand-200 hover:text-brand-700"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditing(member)}
                        className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:border-brand-200 hover:text-brand-700"
                      >
                        <PencilLine size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(member)}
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
          title={editing ? 'Editar miembro' : 'Crear miembro'}
          description="Actualiza la ficha del cliente y manten su informacion lista para seguimiento y atencion."
          fields={fields}
          initialValues={initialValues}
          submitLabel={editing ? 'Guardar cambios' : 'Crear miembro'}
          onClose={() => {
            setEditing(null)
            const nextParams = new URLSearchParams(searchParams)
            nextParams.delete('create')
            setSearchParams(nextParams)
          }}
          onSubmit={handleSubmit}
          loading={submitting}
        />
      ) : null}

      {deleteTarget ? (
        <ConfirmModal
          title="Eliminar miembro"
          description={`Se eliminara el registro de ${deleteTarget.firstName} ${deleteTarget.lastName}.`}
          confirmLabel="Eliminar"
          onClose={() => setDeleteTarget(null)}
          onConfirm={handleDelete}
          loading={submitting}
        />
      ) : null}

      {viewing ? (
        <ConfirmModal
          title={`${viewing.firstName} ${viewing.lastName}`}
          description={`${viewing.email} · ${viewing.phone || 'Sin telefono'} · ${viewing.address || 'Sin direccion registrada'}`}
          confirmLabel="Cerrar"
          onClose={() => setViewing(null)}
          onConfirm={() => setViewing(null)}
        />
      ) : null}
    </div>
  )
}

export default MembersPage
