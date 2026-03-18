import { Suspense, lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'

const AuthLayout = lazy(() => import('../layouts/AuthLayout'))
const DashboardLayout = lazy(() => import('../layouts/DashboardLayout'))
const PublicLayout = lazy(() => import('../layouts/PublicLayout'))

const ClassesPage = lazy(() => import('../pages/ClassesPage'))
const DashboardPage = lazy(() => import('../pages/DashboardPage'))
const LandingPage = lazy(() => import('../pages/LandingPage'))
const LoginPage = lazy(() => import('../pages/LoginPage'))
const MembersPage = lazy(() => import('../pages/MembersPage'))
const MembershipsPage = lazy(() => import('../pages/MembershipsPage'))
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'))
const PaymentsPage = lazy(() => import('../pages/PaymentsPage'))
const PlansPage = lazy(() => import('../pages/PlansPage'))
const ProfilePage = lazy(() => import('../pages/ProfilePage'))
const RegisterPage = lazy(() => import('../pages/RegisterPage'))

function AppRouter() {
  return (
    <Suspense
      fallback={
        <div className="app-shell flex min-h-screen items-center justify-center px-4">
          <div className="panel-surface rounded-[28px] px-6 py-5 text-sm font-medium text-slate-600">
            Cargando experiencia GymFlow...
          </div>
        </div>
      }
    >
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
        </Route>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/app" element={<DashboardLayout />}>
            <Route index element={<Navigate to="/app/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="members" element={<MembersPage />} />
            <Route path="memberships" element={<MembershipsPage />} />
            <Route path="plans" element={<PlansPage />} />
            <Route path="payments" element={<PaymentsPage />} />
            <Route path="classes" element={<ClassesPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}

export default AppRouter
