import bcrypt from 'bcrypt'
import { PrismaClient, UserRole } from '@prisma/client'

const prisma = new PrismaClient()

const userSeed = [
  {
    firstName: 'Andrea',
    lastName: 'Morales',
    email: 'admin@gymflow.com',
    role: UserRole.ADMIN,
    phone: '+51999845214',
    avatarUrl: 'https://i.pravatar.cc/200?img=11',
  },
  {
    firstName: 'Lucia',
    lastName: 'Campos',
    email: 'staff@gymflow.com',
    role: UserRole.STAFF,
    phone: '+51984812563',
    avatarUrl: 'https://i.pravatar.cc/200?img=18',
  },
  {
    firstName: 'Diego',
    lastName: 'Paredes',
    email: 'member@gymflow.com',
    role: UserRole.MEMBER,
    phone: '+51987542136',
    avatarUrl: 'https://i.pravatar.cc/200?img=25',
  },
  {
    firstName: 'Camila',
    lastName: 'Ruiz',
    email: 'camila.ruiz@gymflow.com',
    role: UserRole.STAFF,
    phone: '+51944556677',
    avatarUrl: 'https://i.pravatar.cc/200?img=32',
  },
  {
    firstName: 'Marco',
    lastName: 'Salazar',
    email: 'marco.salazar@gymflow.com',
    role: UserRole.STAFF,
    phone: '+51947896325',
    avatarUrl: 'https://i.pravatar.cc/200?img=44',
  },
  {
    firstName: 'Valeria',
    lastName: 'Cruz',
    email: 'valeria.user@gymflow.com',
    role: UserRole.MEMBER,
    phone: '+51966112233',
    avatarUrl: 'https://i.pravatar.cc/200?img=47',
  },
]

const planSeed = [
  {
    name: 'Basic Monthly',
    description: 'Acceso general al gimnasio en horario regular.',
    price: 39.99,
    durationInDays: 30,
    features: ['Acceso general', 'Horario regular', '1 clase por semana'],
  },
  {
    name: 'Pro Monthly',
    description: 'Clases ilimitadas y reservas desde la app.',
    price: 69.99,
    durationInDays: 30,
    features: ['Clases ilimitadas', 'Reservas online', 'Seguimiento mensual'],
  },
  {
    name: 'Elite Annual',
    description: 'Plan premium con beneficios de alto valor.',
    price: 699.0,
    durationInDays: 365,
    features: ['Todo Pro', 'Invitado mensual', 'Locker priority'],
  },
  {
    name: 'Functional Pack',
    description: 'Pack orientado a clases funcionales y alto rendimiento.',
    price: 55.0,
    durationInDays: 30,
    features: ['4 clases semanales', 'Metrica de progreso', 'Reserva prioritaria'],
  },
]

const memberSeed = [
  {
    firstName: 'Carlos',
    lastName: 'Mendez',
    email: 'carlos.mendez@email.com',
    phone: '+51945961234',
    gender: 'MALE',
    address: 'Miraflores, Lima',
    emergencyContactName: 'Julia Mendez',
    emergencyContactPhone: '+51960125478',
    notes: 'Prefiere clases de fuerza.',
  },
  {
    firstName: 'Valeria',
    lastName: 'Cruz',
    email: 'valeria.cruz@email.com',
    phone: '+51944789321',
    gender: 'FEMALE',
    address: 'San Isidro, Lima',
    emergencyContactName: 'Marco Cruz',
    emergencyContactPhone: '+51987452365',
  },
  {
    firstName: 'Nicolas',
    lastName: 'Ramos',
    email: 'nicolas.ramos@email.com',
    phone: '+51977456328',
    gender: 'MALE',
    address: 'Barranco, Lima',
    emergencyContactName: 'Rosa Ramos',
    emergencyContactPhone: '+51975241369',
    status: 'LEAD',
  },
  {
    firstName: 'Andrea',
    lastName: 'Mora',
    email: 'andrea.mora@email.com',
    phone: '+51966541237',
    gender: 'FEMALE',
    address: 'Surco, Lima',
    emergencyContactName: 'Pablo Mora',
    emergencyContactPhone: '+51977885412',
  },
  {
    firstName: 'Lucia',
    lastName: 'Herrera',
    email: 'lucia.herrera@email.com',
    phone: '+51941125632',
    gender: 'FEMALE',
    address: 'Magdalena, Lima',
    emergencyContactName: 'Andrea Herrera',
    emergencyContactPhone: '+51998412563',
  },
  {
    firstName: 'Miguel',
    lastName: 'Torres',
    email: 'miguel.torres@email.com',
    phone: '+51974412856',
    gender: 'MALE',
    address: 'Jesus Maria, Lima',
    emergencyContactName: 'Luis Torres',
    emergencyContactPhone: '+51987745126',
  },
  {
    firstName: 'Sofia',
    lastName: 'Calderon',
    email: 'sofia.calderon@email.com',
    phone: '+51988974125',
    gender: 'FEMALE',
    address: 'La Molina, Lima',
    emergencyContactName: 'Carla Calderon',
    emergencyContactPhone: '+51975321468',
  },
  {
    firstName: 'Javier',
    lastName: 'Soto',
    email: 'javier.soto@email.com',
    phone: '+51978214569',
    gender: 'MALE',
    address: 'Pueblo Libre, Lima',
    emergencyContactName: 'Marta Soto',
    emergencyContactPhone: '+51966458741',
  },
  {
    firstName: 'Mariana',
    lastName: 'Fuentes',
    email: 'mariana.fuentes@email.com',
    phone: '+51965874123',
    gender: 'FEMALE',
    address: 'San Borja, Lima',
    emergencyContactName: 'Patricia Fuentes',
    emergencyContactPhone: '+51981124567',
  },
  {
    firstName: 'Daniela',
    lastName: 'Rojas',
    email: 'daniela.rojas@email.com',
    phone: '+51988812345',
    gender: 'FEMALE',
    address: 'San Miguel, Lima',
    emergencyContactName: 'Raul Rojas',
    emergencyContactPhone: '+51970021458',
  },
  {
    firstName: 'Alonso',
    lastName: 'Vega',
    email: 'alonso.vega@email.com',
    phone: '+51963214587',
    gender: 'MALE',
    address: 'Lince, Lima',
    emergencyContactName: 'Paola Vega',
    emergencyContactPhone: '+51974125896',
  },
  {
    firstName: 'Fernanda',
    lastName: 'Castro',
    email: 'fernanda.castro@email.com',
    phone: '+51964598712',
    gender: 'FEMALE',
    address: 'Chorrillos, Lima',
    emergencyContactName: 'Sergio Castro',
    emergencyContactPhone: '+51989521478',
    status: 'INACTIVE',
  },
]

const classSeed = [
  ['Functional HIIT', 'Entrenamiento funcional de alta intensidad.', 'Sofia Calderon', 20, 14, 'SCHEDULED', '06:30', '07:20', 0],
  ['Strength Lab', 'Trabajo de fuerza guiado.', 'Miguel Torres', 16, 16, 'FULL', '08:00', '09:00', 0],
  ['Mobility Flow', 'Clase de movilidad y recuperación.', 'Camila Ruiz', 18, 11, 'SCHEDULED', '10:00', '10:50', 0],
  ['Cycling Rush', 'Sesión energética de cycling.', 'Marco Salazar', 15, 13, 'SCHEDULED', '18:00', '18:45', 0],
  ['Core Blast', 'Trabajo de core y estabilidad.', 'Lucia Campos', 18, 10, 'SCHEDULED', '19:00', '19:45', 0],
  ['Box Conditioning', 'Acondicionamiento físico estilo box.', 'Marco Salazar', 14, 14, 'FULL', '20:00', '20:50', 0],
  ['Yoga Reset', 'Clase de recuperación activa.', 'Camila Ruiz', 20, 9, 'SCHEDULED', '07:30', '08:20', 1],
  ['Performance Legs', 'Piernas, potencia y resistencia.', 'Miguel Torres', 16, 12, 'SCHEDULED', '17:00', '17:50', 1],
  ['Upper Strength', 'Fuerza de tren superior.', 'Sofia Calderon', 16, 8, 'SCHEDULED', '18:30', '19:20', 1],
  ['Functional Endurance', 'Resistencia funcional y técnica.', 'Lucia Campos', 20, 15, 'SCHEDULED', '19:30', '20:20', 2],
]

const membershipTemplates = [
  { planIndex: 1, startDate: '2026-03-01', endDate: '2026-03-31', status: 'ACTIVE' },
  { planIndex: 2, startDate: '2026-01-01', endDate: '2026-12-31', status: 'ACTIVE' },
  { planIndex: 0, startDate: '2026-02-01', endDate: '2026-03-02', status: 'EXPIRED' },
  { planIndex: 3, startDate: '2026-03-05', endDate: '2026-04-04', status: 'ACTIVE' },
  { planIndex: 1, startDate: '2026-03-10', endDate: '2026-04-09', status: 'ACTIVE' },
  { planIndex: 0, startDate: '2026-03-12', endDate: '2026-04-11', status: 'PENDING' },
  { planIndex: 2, startDate: '2026-02-15', endDate: '2027-02-14', status: 'ACTIVE' },
  { planIndex: 3, startDate: '2026-03-03', endDate: '2026-04-02', status: 'ACTIVE' },
  { planIndex: 1, startDate: '2026-03-07', endDate: '2026-04-06', status: 'ACTIVE' },
  { planIndex: 0, startDate: '2026-01-10', endDate: '2026-02-09', status: 'EXPIRED' },
  { planIndex: 1, startDate: '2026-03-11', endDate: '2026-04-10', status: 'ACTIVE' },
  { planIndex: 0, startDate: '2026-02-18', endDate: '2026-03-19', status: 'CANCELLED' },
]

const paymentTemplates = [
  { amount: 69.99, paymentDate: '2026-03-01', paymentMethod: 'CARD', status: 'PAID', reference: 'TRX-1001' },
  { amount: 699.0, paymentDate: '2026-01-01', paymentMethod: 'TRANSFER', status: 'PAID', reference: 'TRX-1002' },
  { amount: 39.99, paymentDate: '2026-03-10', paymentMethod: 'YAPE', status: 'PENDING', reference: 'TRX-1003' },
  { amount: 55.0, paymentDate: '2026-03-05', paymentMethod: 'CARD', status: 'PAID', reference: 'TRX-1004' },
  { amount: 69.99, paymentDate: '2026-03-10', paymentMethod: 'PLIN', status: 'PAID', reference: 'TRX-1005' },
  { amount: 39.99, paymentDate: '2026-03-12', paymentMethod: 'CASH', status: 'PENDING', reference: 'TRX-1006' },
  { amount: 699.0, paymentDate: '2026-02-15', paymentMethod: 'CARD', status: 'PAID', reference: 'TRX-1007' },
  { amount: 55.0, paymentDate: '2026-03-03', paymentMethod: 'TRANSFER', status: 'PAID', reference: 'TRX-1008' },
  { amount: 69.99, paymentDate: '2026-03-07', paymentMethod: 'CARD', status: 'PAID', reference: 'TRX-1009' },
  { amount: 39.99, paymentDate: '2026-02-09', paymentMethod: 'YAPE', status: 'FAILED', reference: 'TRX-1010' },
  { amount: 69.99, paymentDate: '2026-03-11', paymentMethod: 'CARD', status: 'PAID', reference: 'TRX-1011' },
  { amount: 39.99, paymentDate: '2026-03-18', paymentMethod: 'CASH', status: 'REFUNDED', reference: 'TRX-1012' },
]

async function main() {
  await prisma.$executeRawUnsafe(`
    TRUNCATE TABLE
      "ClassReservation",
      "Payment",
      "Membership",
      "classes",
      "MembershipPlan",
      "Member",
      "User"
    CASCADE;
  `)

  const hashedPassword = await bcrypt.hash('Password123!', 10)

  const users = await Promise.all(
    userSeed.map((user) =>
      prisma.user.create({
        data: {
          ...user,
          password: hashedPassword,
        },
      }),
    ),
  )

  const plans = await Promise.all(
    planSeed.map((plan) =>
      prisma.membershipPlan.create({
        data: plan,
      }),
    ),
  )

  const members = await Promise.all(
    memberSeed.map((member) =>
      prisma.member.create({
        data: member,
      }),
    ),
  )

  const memberships = await Promise.all(
    members.map((member, index) => {
      const template = membershipTemplates[index]
      return prisma.membership.create({
        data: {
          memberId: member.id,
          planId: plans[template.planIndex].id,
          startDate: new Date(template.startDate),
          endDate: new Date(template.endDate),
          status: template.status,
        },
      })
    }),
  )

  await Promise.all(
    memberships.map((membership, index) => {
      const template = paymentTemplates[index]
      return prisma.payment.create({
        data: {
          memberId: members[index].id,
          membershipId: membership.id,
          amount: template.amount,
          paymentDate: new Date(template.paymentDate),
          paymentMethod: template.paymentMethod,
          status: template.status,
          reference: template.reference,
          notes:
            template.status === 'PENDING'
              ? 'Pago pendiente de confirmacion.'
              : 'Pago generado desde seed demo.',
        },
      })
    }),
  )

  const today = new Date()
  const classes = await Promise.all(
    classSeed.map(
      ([
        title,
        description,
        trainerName,
        capacity,
        enrolledCount,
        status,
        startTime,
        endTime,
        dayOffset,
      ]) =>
        prisma.gymClass.create({
          data: {
            title,
            description,
            trainerName,
            capacity,
            enrolledCount,
            status,
            startTime,
            endTime,
            date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + dayOffset),
          },
        }),
    ),
  )

  const reservationPairs = [
    [0, 0],
    [0, 3],
    [1, 1],
    [2, 4],
    [3, 5],
    [3, 6],
    [4, 7],
    [5, 8],
    [6, 9],
    [7, 10],
    [8, 11],
    [9, 2],
  ]

  await Promise.all(
    reservationPairs.map(([classIndex, memberIndex], index) =>
      prisma.classReservation.create({
        data: {
          classId: classes[classIndex].id,
          memberId: members[memberIndex].id,
          status: index === 7 ? 'ATTENDED' : 'CONFIRMED',
        },
      }),
    ),
  )

  console.log('Seed completed successfully')
  console.table([
    { entity: 'Users', total: users.length },
    { entity: 'Members', total: members.length },
    { entity: 'Plans', total: plans.length },
    { entity: 'Memberships', total: memberships.length },
    { entity: 'Classes', total: classes.length },
    { entity: 'Reservations', total: reservationPairs.length },
  ])
}

main()
  .catch((error) => {
    console.error('Seed failed', error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
