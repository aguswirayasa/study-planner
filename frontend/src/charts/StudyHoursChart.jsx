/**
 * Komponen Bar Chart untuk visualisasi jam belajar harian.
 *
 * Menampilkan data jam belajar per hari dalam 7 hari terakhir
 * menggunakan library Recharts dengan desain yang sesuai tema aplikasi.
 *
 * @module charts/StudyHoursChart
 */
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

/**
 * Komponen tooltip kustom untuk Bar Chart.
 *
 * @param {object} props - Props dari Recharts tooltip
 */
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-lg bg-white border border-slate-100 shadow-md px-3 py-2">
      <p className="text-xs font-medium text-slate-600 mb-1">{label}</p>
      <p className="text-sm font-semibold text-blue-600">
        {payload[0]?.value ?? 0} jam
      </p>
    </div>
  )
}

/**
 * Komponen StudyHoursChart menampilkan bar chart jam belajar harian.
 *
 * @param {object} props
 * @param {Array<{day: string, hours: number}>} props.data - Data jam belajar per hari
 */
export default function StudyHoursChart({ data }) {
  if (!data?.length) {
    return (
      <div className="h-48 flex items-center justify-center text-slate-400 text-sm">
        Belum ada data sesi belajar minggu ini
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
        <XAxis
          dataKey="day"
          tick={{ fontSize: 12, fill: '#94A3B8' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 12, fill: '#94A3B8' }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F8FAFC' }} />
        <Bar
          dataKey="hours"
          fill="#3B82F6"
          radius={[4, 4, 0, 0]}
          maxBarSize={40}
        />
      </BarChart>
    </ResponsiveContainer>
  )
}
