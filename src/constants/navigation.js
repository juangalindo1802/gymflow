import {
  CalendarDays,
  CreditCard,
  LayoutDashboard,
  Layers3,
  Package,
  UserCircle2,
  Users,
} from 'lucide-react'

export const dashboardNavigation = [
  { label: 'Dashboard', to: '/app/dashboard', icon: LayoutDashboard },
  { label: 'Miembros', to: '/app/members', icon: Users },
  { label: 'Membresias', to: '/app/memberships', icon: Layers3 },
  { label: 'Planes', to: '/app/plans', icon: Package },
  { label: 'Pagos', to: '/app/payments', icon: CreditCard },
  { label: 'Clases', to: '/app/classes', icon: CalendarDays },
  { label: 'Perfil', to: '/app/profile', icon: UserCircle2 },
]
