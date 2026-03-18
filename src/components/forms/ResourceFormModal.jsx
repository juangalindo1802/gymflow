import { useEffect, useState } from 'react'
import Button from '../ui/Button'
import Input from '../ui/Input'
import Modal from '../ui/Modal'
import Textarea from '../ui/Textarea'

function Field({ field, value, onChange }) {
  if (field.type === 'select') {
    return (
      <select
        value={value}
        onChange={(event) => onChange(field.name, event.target.value)}
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
      >
        <option value="">Selecciona una opcion</option>
        {field.options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    )
  }

  if (field.type === 'textarea') {
    return (
      <Textarea
        value={value}
        onChange={(event) => onChange(field.name, event.target.value)}
        placeholder={field.placeholder}
      />
    )
  }

  return (
    <Input
      type={field.type || 'text'}
      value={value}
      onChange={(event) => onChange(field.name, event.target.value)}
      placeholder={field.placeholder}
    />
  )
}

function ResourceFormModal({
  title,
  description,
  fields,
  initialValues,
  submitLabel,
  onClose,
  onSubmit,
  loading,
}) {
  const [values, setValues] = useState(initialValues)

  useEffect(() => {
    setValues(initialValues)
  }, [initialValues])

  const handleChange = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(values)
  }

  return (
    <Modal title={title} description={description} onClose={onClose}>
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map((field) => (
            <label
              key={field.name}
              className={field.colSpan === 2 ? 'sm:col-span-2' : ''}
            >
              <span className="mb-2 block text-sm font-medium text-slate-700">
                {field.label}
              </span>
              <Field
                field={field}
                value={values[field.name] ?? ''}
                onChange={handleChange}
              />
            </label>
          ))}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="accent" disabled={loading}>
            {loading ? 'Guardando...' : submitLabel}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default ResourceFormModal
