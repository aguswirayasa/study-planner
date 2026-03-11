/**
 * Komponen Line Chart untuk visualisasi tren jam belajar.
 *
 * Menampilkan tren jam belajar per minggu dalam bentuk area chart
 * menggunakan Recharts dengan area bergradien.
 *
 * @module charts/StudyTrendChart
 */
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

/**
 * Komponen tooltip kustom untuk Line/Area Chart.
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
 * Komponen StudyTrendChart menampilkan tren belajar mingguan.
 *
 * @param {object} props
 * @param {Array<{day: string, hours: number}>} props.data - Data tren belajar
 */
export default function StudyTrendChart({ data }) {
  if (!data?.length) {
    return (
      <div className="h-48 flex items-center justify-center text-slate-400 text-sm">
        Belum ada data untuk ditampilkan
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.15} />
            <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
          </linearGradient>
        </defs>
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
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="hours"
          stroke="#3B82F6"
          strokeWidth={2}
          fill="url(#colorHours)"
          dot={{ r: 3, fill: '#3B82F6', strokeWidth: 0 }}
          activeDot={{ r: 5, fill: '#3B82F6' }}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
