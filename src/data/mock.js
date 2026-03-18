export const metrics = [
  {
    label: 'Miembros totales',
    value: '1,284',
    trend: '+12.4%',
    detail: '88 nuevos registros en 30 dias',
  },
  {
    label: 'Membresias activas',
    value: '1,096',
    trend: '+8.2%',
    detail: '85% de retencion mensual',
  },
  {
    label: 'Ingresos mensuales',
    value: '$24,860',
    trend: '+16.1%',
    detail: 'Comparado con febrero',
  },
  {
    label: 'Clases de hoy',
    value: '18',
    trend: '92% ocupacion',
    detail: '146 reservas confirmadas',
  },
]

export const revenueData = [
  { name: 'Oct', revenue: 16900, members: 940 },
  { name: 'Nov', revenue: 18500, members: 1015 },
  { name: 'Dic', revenue: 19750, members: 1076 },
  { name: 'Ene', revenue: 21500, members: 1132 },
  { name: 'Feb', revenue: 22100, members: 1188 },
  { name: 'Mar', revenue: 24860, members: 1284 },
]

export const attendanceData = [
  { name: 'Lun', bookings: 52, capacity: 60 },
  { name: 'Mar', bookings: 48, capacity: 60 },
  { name: 'Mie', bookings: 57, capacity: 62 },
  { name: 'Jue', bookings: 61, capacity: 65 },
  { name: 'Vie', bookings: 54, capacity: 60 },
  { name: 'Sab', bookings: 41, capacity: 50 },
]

export const recentActivity = [
  {
    title: 'Pago procesado',
    description: 'Andrea Mora renovo membresia Pro trimestral.',
    time: 'Hace 12 min',
  },
  {
    title: 'Nueva reserva',
    description: 'Clase de Functional HIIT con 2 cupos restantes.',
    time: 'Hace 28 min',
  },
  {
    title: 'Alerta de vencimiento',
    description: '17 membresias expiran durante los proximos 3 dias.',
    time: 'Hace 1 h',
  },
  {
    title: 'Nuevo miembro',
    description: 'Carlos Mendez se registro desde la landing publica.',
    time: 'Hace 2 h',
  },
]

export const members = [
  {
    id: 'GF-1042',
    name: 'Andrea Mora',
    email: 'andrea.mora@gymflow.app',
    plan: 'Elite Annual',
    status: 'Activa',
    paymentStatus: 'Pagado',
    joinDate: '12 Mar 2025',
    visits: 19,
  },
  {
    id: 'GF-1043',
    name: 'Carlos Mendez',
    email: 'carlos.mendez@email.com',
    plan: 'Pro Monthly',
    status: 'Pendiente',
    paymentStatus: 'Pendiente',
    joinDate: '10 Mar 2025',
    visits: 4,
  },
  {
    id: 'GF-1044',
    name: 'Lucia Herrera',
    email: 'lucia.herrera@email.com',
    plan: 'Functional Pack',
    status: 'Activa',
    paymentStatus: 'Pagado',
    joinDate: '07 Mar 2025',
    visits: 13,
  },
  {
    id: 'GF-1045',
    name: 'Diego Paredes',
    email: 'diego.paredes@email.com',
    plan: 'Basic Monthly',
    status: 'Vencida',
    paymentStatus: 'Vencido',
    joinDate: '24 Feb 2025',
    visits: 7,
  },
  {
    id: 'GF-1046',
    name: 'Valeria Cruz',
    email: 'valeria.cruz@email.com',
    plan: 'Elite Annual',
    status: 'Activa',
    paymentStatus: 'Pagado',
    joinDate: '18 Feb 2025',
    visits: 24,
  },
  {
    id: 'GF-1047',
    name: 'Nicolas Ramos',
    email: 'nicolas.ramos@email.com',
    plan: 'Pro Monthly',
    status: 'Activa',
    paymentStatus: 'Pagado',
    joinDate: '12 Feb 2025',
    visits: 16,
  },
]

export const plans = [
  {
    id: 'plan-basic',
    name: 'Basic Monthly',
    price: '$39',
    duration: 'Mensual',
    status: 'Activo',
    members: 312,
    accent: 'from-slate-900 to-slate-700',
    benefits: ['Acceso general', 'Horario regular', '1 clase grupal por semana'],
  },
  {
    id: 'plan-pro',
    name: 'Pro Monthly',
    price: '$69',
    duration: 'Mensual',
    status: 'Popular',
    members: 508,
    accent: 'from-brand-600 to-brand-400',
    benefits: ['Clases ilimitadas', 'App de reservas', 'Seguimiento mensual'],
  },
  {
    id: 'plan-elite',
    name: 'Elite Annual',
    price: '$699',
    duration: 'Anual',
    status: 'Premium',
    members: 188,
    accent: 'from-emerald-600 to-accent-500',
    benefits: ['Nutricion inicial', 'Locker priority', 'Invitado mensual'],
  },
]

export const payments = [
  {
    id: 'PAY-2031',
    member: 'Andrea Mora',
    plan: 'Elite Annual',
    amount: 699,
    method: 'Tarjeta',
    date: '14 Mar 2025',
    status: 'Pagado',
  },
  {
    id: 'PAY-2032',
    member: 'Carlos Mendez',
    plan: 'Pro Monthly',
    amount: 69,
    method: 'Transferencia',
    date: '13 Mar 2025',
    status: 'Pendiente',
  },
  {
    id: 'PAY-2033',
    member: 'Lucia Herrera',
    plan: 'Functional Pack',
    amount: 55,
    method: 'Tarjeta',
    date: '12 Mar 2025',
    status: 'Pagado',
  },
  {
    id: 'PAY-2034',
    member: 'Diego Paredes',
    plan: 'Basic Monthly',
    amount: 39,
    method: 'Efectivo',
    date: '08 Mar 2025',
    status: 'Vencido',
  },
  {
    id: 'PAY-2035',
    member: 'Valeria Cruz',
    plan: 'Elite Annual',
    amount: 699,
    method: 'Tarjeta',
    date: '06 Mar 2025',
    status: 'Pagado',
  },
]

export const classes = [
  {
    id: 'CLS-112',
    name: 'Functional HIIT',
    trainer: 'Sofia Calderon',
    time: '06:30 - 07:20',
    capacity: '18 / 20',
    intensity: 'Alta',
    status: 'Disponible',
  },
  {
    id: 'CLS-113',
    name: 'Strength Lab',
    trainer: 'Miguel Torres',
    time: '08:00 - 09:00',
    capacity: '20 / 20',
    intensity: 'Media',
    status: 'Completa',
  },
  {
    id: 'CLS-114',
    name: 'Mobility Flow',
    trainer: 'Camila Ruiz',
    time: '18:30 - 19:20',
    capacity: '11 / 16',
    intensity: 'Suave',
    status: 'Disponible',
  },
  {
    id: 'CLS-115',
    name: 'Cycling Rush',
    trainer: 'Marco Salazar',
    time: '19:30 - 20:15',
    capacity: '14 / 15',
    intensity: 'Alta',
    status: 'Ultimos cupos',
  },
]

export const testimonials = [
  {
    name: 'Daniela Rojas',
    role: 'Directora de Operaciones, Pulse Studio',
    quote:
      'GymFlow nos dio una operacion mucho mas ordenada. Pasamos de usar hojas sueltas a tener control real del negocio.',
  },
  {
    name: 'Javier Soto',
    role: 'Owner, CoreFit Club',
    quote:
      'La vista de pagos y reservas transmite orden desde el primer vistazo. Facil de usar, clara y muy profesional.',
  },
  {
    name: 'Mariana Fuentes',
    role: 'Manager, Urban Motion',
    quote:
      'La interfaz ayuda a vender mejor la propuesta del gimnasio porque todo se ve premium y confiable desde el primer vistazo.',
  },
]
