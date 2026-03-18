import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../hooks/useToast'
import { getErrorMessage } from '../utils/http'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'

const schema = z.object({
  email: z.string().email('Ingresa un correo valido.'),
  password: z.string().min(8, 'La contrasena debe tener al menos 8 caracteres.'),
})

function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, isAuthenticated } = useAuth()
  const toast = useToast()
  const [showPassword, setShowPassword] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      email: 'admin@gymflow.com',
      password: 'Password123!',
    },
  })

  if (isAuthenticated) {
    return <Navigate to="/app/dashboard" replace />
  }

  const onSubmit = async (values) => {
    try {
      await login(values)
      toast.success('Sesion iniciada', 'Bienvenido de nuevo a GymFlow.')
      navigate(location.state?.from?.pathname || '/app/dashboard', { replace: true })
    } catch (error) {
      toast.error('No se pudo iniciar sesion', getErrorMessage(error))
    }
  }

  return (
    <Card className="w-full max-w-xl p-8 sm:p-10">
      <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand-600">
        Acceso
      </p>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-slate-950">
        Inicia sesion en tu panel.
      </h1>
      <p className="mt-4 text-sm leading-6 text-slate-500">
        Accede a la operacion diaria del gimnasio y revisa miembros, pagos, clases
        y renovaciones desde un solo lugar.
      </p>

      <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <Mail size={16} />
            Correo
          </span>
          <Input type="email" error={errors.email} {...register('email')} />
          {errors.email ? (
            <span className="mt-2 block text-sm text-rose-600">{errors.email.message}</span>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <LockKeyhole size={16} />
            Contrasena
          </span>
          <div className="relative">
            <Input
              type={showPassword ? 'text' : 'password'}
              error={errors.password}
              className="pr-12"
              {...register('password')}
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password ? (
            <span className="mt-2 block text-sm text-rose-600">
              {errors.password.message}
            </span>
          ) : null}
        </label>

        <Button type="submit" variant="accent" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Ingresando...' : 'Entrar al panel'}
        </Button>
      </form>

      <div className="mt-6 rounded-2xl border border-brand-100 bg-brand-50 px-4 py-3 text-sm text-brand-700">
        Acceso administrativo: admin@gymflow.com / Password123!
      </div>

      <p className="mt-6 text-sm text-slate-500">
        ¿Todavia no tienes cuenta?{' '}
        <Link to="/register" className="font-semibold text-brand-700">
          Crear acceso
        </Link>
      </p>
    </Card>
  )
}

export default LoginPage
