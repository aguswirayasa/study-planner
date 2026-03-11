/**
 * Komponen Pie Chart untuk visualisasi distribusi mata pelajaran.
 *
 * Menampilkan distribusi waktu belajar per mata pelajaran dalam
 * bentuk donut chart menggunakan Recharts.
 *
 * @module charts/SubjectPieChart
 */
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

/**
 * Komponen tooltip kustom untuk Pie Chart.
 */
function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null

  const data = payload[0]?.payload
  return (
    <div className="rounded-lg bg-white border border-slate-100 shadow-md px-3 py-2">
      <p className="text-xs font-medium text-slate-600 mb-1">{data?.name}</p>
      <p className="text-sm font-semibold" style={{ color: data?.color }}>
        {data?.total_hours} jam ({data?.percentage}%)
      </p>
    </div>
  )
}

/**
 * Komponen SubjectPieChart menampilkan distribusi mata pelajaran.
 *
 * @param {object} props
 * @param {Array<{name: string, color: string, total_hours: number, percentage: number}>} props.data
 */
export default function SubjectPieChart({ data }) {
  if (!data?.length) {
    return (
      <div className="h-48 flex items-center justify-center text-slate-400 text-sm">
        Belum ada data sesi belajar
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={50}
          outerRadius={80}
          paddingAngle={3}
          dataKey="total_hours"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color || '#3B82F6'} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend
          formatter={(value) => (
            <span style={{ color: '#475569', fontSize: '12px' }}>{value}</span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}
