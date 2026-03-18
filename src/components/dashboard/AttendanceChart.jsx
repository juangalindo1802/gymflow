import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import Card from '../ui/Card'

function AttendanceChart({ data }) {
  return (
    <Card className="p-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-600">
          Reservas
        </p>
        <h3 className="mt-3 font-display text-2xl font-semibold text-slate-950">
          Ocupacion semanal
        </h3>
      </div>
      <div className="mt-6 h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="name" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} />
            <Tooltip />
            <Bar dataKey="bookings" fill="#0f172a" radius={[12, 12, 0, 0]} />
            <Bar dataKey="capacity" fill="#cbd5e1" radius={[12, 12, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

export default AttendanceChart
