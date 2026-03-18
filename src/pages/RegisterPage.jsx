import { zodResolver } from '@hookform/resolvers/zod'
import { Building2, Mail, ShieldCheck, User2 } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../hooks/useToast'
import { getErrorMessage } from '../utils/http'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'

const schema = z.object({
  firstName: z.string().min(2, 'Ingresa tu nombre.'),
  lastName: z.string().min(2, 'Ingresa tu apellido.'),
  email: z.string().email('Ingresa un correo valido.'),
  phone: z.string().min(7, 'Ingresa un telefono valido.'),
  password: z.string().min(8, 'La contrasena debe tener al menos 8 caracteres.'),
})

function RegisterPage() {
  const navigate = useNavigate()
  const { register: registerUser, isAuthenticated } = useAuth()
  const toast = useToast()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
  })

  if (isAuthenticated) {
    return <Navigate to="/app/dashboard" replace />
  }

  const onSubmit = async (values) => {
    try {
      await registerUser(values)
      toast.success('Cuenta creada', 'Tu acceso fue registrado correctamente.')
      navigate('/app/dashboard', { replace: true })
    } catch (error) {
      toast.error('No se pudo crear la cuenta', getErrorMessage(error))
    }
  }

  return (
    <Card className="w-full max-w-2xl p-8 sm:p-10">
      <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand-600">
        Registro
      </p>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-slate-950">
        Crea tu acceso al sistema.
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-6 text-slate-500">
        Registra un nuevo acceso para administrar miembros, cobros, clases y el
        seguimiento general de la operacion.
      </p>

      <form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
        <label>
          <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <User2 size={16} />
            Nombre
          </span>
          <Input error={errors.firstName} {...register('firstName')} />
        </label>
        <label>
          <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <Building2 size={16} />
            Apellido
          </span>
          <Input error={errors.lastName} {...register('lastName')} />
        </label>
        <label className="sm:col-span-2">
          <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <Mail size={16} />
            Correo
          </span>
          <Input type="email" error={errors.email} {...register('email')} />
        </label>
        <label>
          <span className="mb-2 block text-sm font-medium text-slate-700">Telefono</span>
          <Input error={errors.phone} {...register('phone')} />
        </label>
        <label>
          <span className="mb-2 block text-sm font-medium text-slate-700">Contrasena</span>
          <Input type="password" error={errors.password} {...register('password')} />
        </label>

        <div className="sm:col-span-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
          <div className="flex items-start gap-3">
            <div className="rounded-2xl bg-emerald-50 p-2 text-emerald-600">
              <ShieldCheck size={18} />
            </div>
            <div>
              <p className="font-semibold text-slate-900">Acceso inmediato al sistema</p>
              <p className="mt-1 text-sm text-slate-500">
                Una vez creado el usuario, podras entrar y comenzar a gestionar
                la operacion del gimnasio de inmediato.
              </p>
            </div>
          </div>
        </div>

        <Button type="submit" variant="accent" className="sm:col-span-2" disabled={isSubmitting}>
          {isSubmitting ? 'Creando acceso...' : 'Crear cuenta'}
        </Button>
      </form>

      <p className="mt-6 text-sm text-slate-500">
        ¿Ya tienes acceso?{' '}
        <Link to="/login" className="font-semibold text-brand-700">
          Iniciar sesion
        </Link>
      </p>
    </Card>
  )
}

export default RegisterPage
