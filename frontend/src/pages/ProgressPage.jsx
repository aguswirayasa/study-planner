/**
 * Halaman Analisis Progres Belajar aplikasi Study Planner.
 *
 * Menampilkan analitik komprehensif perkembangan belajar pengguna
 * melalui berbagai grafik dan metrik statistik.
 *
 * @module pages/ProgressPage
 */
import { useProgressStats, useStudyHoursWeekly, useSubjectDistribution } from '@/hooks/useProgress'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Clock, BookOpen, CheckSquare, TrendingUp } from 'lucide-react'
import StudyHoursChart from '@/charts/StudyHoursChart'
import SubjectPieChart from '@/charts/SubjectPieChart'
import StudyTrendChart from '@/charts/StudyTrendChart'

/**
 * Komponen kartu metrik tunggal.
 *
 * @param {object} props
 * @param {string} props.title - Judul metrik
 * @param {string|number} props.value - Nilai utama metrik
 * @param {string} [props.subtitle] - Informasi tambahan
 * @param {React.Component} props.icon - Ikon Lucide
 * @param {string} props.iconBg - Warna latar ikon
 * @param {string} props.iconColor - Warna ikon
 */
function MetricCard({ title, value, subtitle, icon: Icon, iconBg, iconColor }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
            {subtitle && (
              <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
            )}
          </div>
          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${iconBg}`}>
            <Icon className={`h-5 w-5 ${iconColor}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

/**
 * Komponen ProgressPage menampilkan analitik progress belajar.
 *
 * Menggunakan tiga sumber data berbeda:
 * - Progress stats untuk kartu metrik
 * - Weekly hours untuk bar chart
 * - Subject distribution untuk pie chart dan ringkasan
 */
export default function ProgressPage() {
  const { data: stats, isLoading: statsLoading } = useProgressStats()
  const { data: weeklyHours, isLoading: weeklyLoading } = useStudyHoursWeekly()
  const { data: distribution, isLoading: distLoading } = useSubjectDistribution()

  /**
   * Array metrik yang akan dirender menggunakan map.
   * Setiap item merepresentasikan satu kartu statistik.
   */
  const metrics = [
    {
      title: 'Total Jam Belajar',
      value: statsLoading ? '...' : `${stats?.total_hours ?? 0} Jam`,
      subtitle: `Dari ${stats?.total_sessions ?? 0} sesi`,
      icon: Clock,
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-500',
    },
    {
      title: 'Mata Pelajaran Terpopuler',
      value: statsLoading ? '...' : (stats?.top_subject || '-'),
      subtitle: distribution?.[0] ? `${distribution[0].total_hours} jam` : '',
      icon: BookOpen,
      iconBg: 'bg-indigo-50',
      iconColor: 'text-indigo-500',
    },
    {
      title: 'Persentase Tugas Selesai',
      value: statsLoading ? '...' : (
        stats?.total_tasks
          ? `${Math.round((stats.completed_tasks / stats.total_tasks) * 100)}%`
          : '0%'
      ),
      subtitle: statsLoading ? '' : `${stats?.completed_tasks ?? 0} dari ${stats?.total_tasks ?? 0}`,
      icon: CheckSquare,
      iconBg: 'bg-green-50',
      iconColor: 'text-green-500',
    },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Analisis Progres Belajar</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Pantau perkembangan dan konsistensi belajar Anda
          </p>
        </div>
      </div>

      {/* Kartu Metrik Utama - iterasi array metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.title} {...metric} />
        ))}
      </div>

      {/* Charts Baris Pertama */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart - Jam Belajar Mingguan */}
        <Card>
          <CardHeader>
            <CardTitle>Jam Belajar Mingguan</CardTitle>
          </CardHeader>
          <CardContent>
            {weeklyLoading ? (
              <div className="h-48 flex items-center justify-center text-slate-400 text-sm">
                Memuat data...
              </div>
            ) : (
              <StudyHoursChart data={weeklyHours || []} />
            )}
          </CardContent>
        </Card>

        {/* Pie Chart - Distribusi Mata Pelajaran */}
        <Card>
          <CardHeader>
            <CardTitle>Distribusi Mata Pelajaran</CardTitle>
          </CardHeader>
          <CardContent>
            {distLoading ? (
              <div className="h-48 flex items-center justify-center text-slate-400 text-sm">
                Memuat data...
              </div>
            ) : (
              <SubjectPieChart data={distribution || []} />
            )}
          </CardContent>
        </Card>
      </div>

      {/* Line/Area Chart - Tren Belajar */}
      <Card>
        <CardHeader>
          <CardTitle>Tren Jam Belajar</CardTitle>
        </CardHeader>
        <CardContent>
          {weeklyLoading ? (
            <div className="h-48 flex items-center justify-center text-slate-400 text-sm">
              Memuat data...
            </div>
          ) : (
            <StudyTrendChart data={weeklyHours || []} />
          )}
        </CardContent>
      </Card>

      {/* Ringkasan Distribusi Mata Pelajaran */}
      {distribution && distribution.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Ringkasan per Mata Pelajaran</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {/* Iterasi array distribusi mata pelajaran */}
              {distribution.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div
                    className="h-3 w-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-slate-700 truncate">
                        {item.name}
                      </span>
                      <span className="text-sm text-slate-500 ml-2 flex-shrink-0">
                        {item.total_hours} jam ({item.percentage}%)
                      </span>
                    </div>
                    {/* Progress bar persentase */}
                    <div className="h-1.5 w-full rounded-full bg-slate-100">
                      <div
                        className="h-1.5 rounded-full transition-all"
                        style={{
                          width: `${item.percentage}%`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Ringkasan Pencapaian */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {
            label: 'Tugas Selesai',
            value: statsLoading ? '-' : `${stats?.completed_tasks ?? 0}/${stats?.total_tasks ?? 0}`,
          },
          {
            label: 'Total Sesi Belajar',
            value: statsLoading ? '-' : `${stats?.total_sessions ?? 0} Sesi`,
          },
          {
            label: 'Total Jam Belajar',
            value: statsLoading ? '-' : `${stats?.total_hours ?? 0} Jam`,
          },
          {
            label: 'Jam Minggu Ini',
            value: statsLoading ? '-' : `${stats?.weekly_hours ?? 0} Jam`,
          },
        ].map((item) => (
          <Card key={item.label}>
            <CardContent className="pt-4 pb-4 text-center">
              <p className="text-lg font-bold text-slate-900">{item.value}</p>
              <p className="text-xs text-slate-500 mt-0.5">{item.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
