import { CalendarPlus2, PencilLine, Search, Trash2 } from 'lucide-react'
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
  createClass,
  deleteClass,
  getClasses,
  updateClass,
} from '../services/classService'
import { formatDate, formatStatusLabel, getBadgeTone } from '../utils/format'
import { getErrorMessage } from '../utils/http'

function ClassesPage() {
  const toast = useToast()
  const [searchParams, setSearchParams] = useSearchParams()
  const [classes, setClasses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [search, setSearch] = useState(() => searchParams.get('search') || '')

  const createQueryActive = searchParams.get('create') === '1'
  const modalOpen = createQueryActive || Boolean(editing)

  const fields = [
    { name: 'title', label: 'Titulo' },
    { name: 'trainerName', label: 'Entrenador' },
    { name: 'date', label: 'Fecha', type: 'date' },
    { name: 'capacity', label: 'Capacidad', type: 'number' },
    { name: 'startTime', label: 'Hora inicio', type: 'time' },
    { name: 'endTime', label: 'Hora fin', type: 'time' },
    {
      name: 'status',
      label: 'Estado',
      type: 'select',
      options: ['SCHEDULED', 'COMPLETED', 'CANCELLED', 'FULL'].map((status) => ({
        value: status,
        label: formatStatusLabel(status),
      })),
    },
    { name: 'description', label: 'Descripcion', type: 'textarea', colSpan: 2 },
  ]

  const initialValues = editing
    ? {
        title: editing.title || '',
        trainerName: editing.trainerName || '',
        date: editing.date.slice(0, 10),
        capacity: editing.capacity,
        startTime: editing.startTime,
        endTime: editing.endTime,
        status: editing.status,
        description: editing.description || '',
      }
    : {
        title: '',
        trainerName: '',
        date: '',
        capacity: 16,
        startTime: '18:00',
        endTime: '18:45',
        status: 'SCHEDULED',
        description: '',
      }

  const classesStats = useMemo(
    () => ({
      scheduled: classes.filter((item) => item.status === 'SCHEDULED').length,
      full: classes.filter((item) => item.status === 'FULL').length,
      attendance: classes.reduce((acc, item) => acc + item.enrolledCount, 0),
    }),
    [classes],
  )

  const loadClasses = async () => {
    try {
      const response = await getClasses({ limit: 100, search: search || undefined })
      setClasses(response.items)
      setError('')
    } catch (loadError) {
      setError(getErrorMessage(loadError, 'No se pudieron cargar las clases.'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadClasses()
  }, [search])

  useEffect(() => {
    const nextParams = new URLSearchParams()

    if (createQueryActive) {
      nextParams.set('create', '1')
    }

    if (search) {
      nextParams.set('search', search)
    }

    setSearchParams(nextParams, { replace: true })
  }, [createQueryActive, search, setSearchParams])

  const handleSubmit = async (values) => {
    setSubmitting(true)
    try {
      const payload = {
        title: values.title,
        trainerName: values.trainerName,
        description: values.description || null,
        capacity: Number(values.capacity),
        date: new Date(values.date).toISOString(),
        startTime: values.startTime,
        endTime: values.endTime,
        status: values.status,
      }

      if (editing) {
        await updateClass(editing.id, payload)
        toast.success('Clase actualizada')
      } else {
        await createClass(payload)
        toast.success('Clase creada')
      }

      setEditing(null)
      const nextParams = new URLSearchParams(search ? { search } : {})
      setSearchParams(nextParams)
      await loadClasses()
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
      await deleteClass(deleteTarget.id)
      toast.success('Clase eliminada')
      setDeleteTarget(null)
      await loadClasses()
    } catch (deleteError) {
      toast.error('No se pudo eliminar', getErrorMessage(deleteError))
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="panel-surface py-20">
        <Spinner label="Cargando clases..." />
      </div>
    )
  }

  if (error) {
    return (
      <EmptyState
        title="No se pudieron cargar las clases"
        description={error}
        action={<Button onClick={loadClasses}>Reintentar</Button>}
      />
    )
  }

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex-1">
            <p className="text-sm leading-6 text-slate-500">
              Organiza la agenda del estudio con horarios, cupos y entrenadores visibles de un vistazo.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-[24px] bg-slate-50 px-4 py-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Programadas</p>
                <p className="mt-2 text-2xl font-semibold text-slate-950">{classesStats.scheduled}</p>
              </div>
              <div className="rounded-[24px] bg-slate-50 px-4 py-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Completas</p>
                <p className="mt-2 text-2xl font-semibold text-slate-950">{classesStats.full}</p>
              </div>
              <div className="rounded-[24px] bg-slate-50 px-4 py-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Reservas</p>
                <p className="mt-2 text-2xl font-semibold text-slate-950">{classesStats.attendance}</p>
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col gap-3 xl:max-w-[430px]">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar por clase o entrenador..."
                className="pl-11"
              />
            </div>
            <Button
              variant="accent"
              icon={CalendarPlus2}
              onClick={() => setSearchParams(search ? { search, create: '1' } : { create: '1' })}
            >
              Programar clase
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {classes.map((item) => (
          <Card key={item.id} className="p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                  {formatDate(item.date)}
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold text-slate-950">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-slate-500">{item.description}</p>
              </div>
              <Badge tone={getBadgeTone(item.status)}>{formatStatusLabel(item.status)}</Badge>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 px-4 py-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Horario</p>
                <p className="mt-3 text-sm font-semibold text-slate-800">
                  {item.startTime} - {item.endTime}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 px-4 py-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Coach</p>
                <p className="mt-3 text-sm font-semibold text-slate-800">{item.trainerName}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 px-4 py-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Cupos</p>
                <p className="mt-3 text-sm font-semibold text-slate-800">
                  {item.enrolledCount} / {item.capacity}
                </p>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <Button
                variant="secondary"
                className="flex-1"
                icon={PencilLine}
                onClick={() => setEditing(item)}
              >
                Editar agenda
              </Button>
              <Button
                variant="subtle"
                className="flex-1 hover:bg-rose-50 hover:text-rose-700"
                icon={Trash2}
                onClick={() => setDeleteTarget(item)}
              >
                Eliminar
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {modalOpen ? (
        <ResourceFormModal
          title={editing ? 'Editar clase' : 'Crear clase'}
          description="Actualiza la agenda de clases del gimnasio."
          fields={fields}
          initialValues={initialValues}
          submitLabel={editing ? 'Guardar cambios' : 'Crear clase'}
          onClose={() => {
            setEditing(null)
            const nextParams = new URLSearchParams(search ? { search } : {})
            setSearchParams(nextParams)
          }}
          onSubmit={handleSubmit}
          loading={submitting}
        />
      ) : null}

      {deleteTarget ? (
        <ConfirmModal
          title="Eliminar clase"
          description={`Se eliminara la clase ${deleteTarget.title}.`}
          confirmLabel="Eliminar"
          onClose={() => setDeleteTarget(null)}
          onConfirm={handleDelete}
          loading={submitting}
        />
      ) : null}
    </div>
  )
}

export default ClassesPage
