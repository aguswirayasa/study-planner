/**
 * Halaman Dashboard aplikasi Study Planner.
 *
 * Menampilkan ringkasan aktivitas belajar pengguna termasuk
 * statistik utama, grafik aktivitas, dan daftar tugas mendatang.
 *
 * @module pages/DashboardPage
 */
import { useAuth } from '@/hooks/useAuth'
import { useProgressStats, useStudyHoursWeekly, useSubjectDistribution } from '@/hooks/useProgress'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Clock, BookOpen, CheckSquare, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate, formatDuration, getPriorityColor, getPriorityLabel, getDaysUntilDue } from '@/lib/utils'
import StudyHoursChart from '@/charts/StudyHoursChart'
import SubjectPieChart from '@/charts/SubjectPieChart'

/**
 * Komponen stat card untuk menampilkan metrik tunggal.
 *
 * @param {object} props
 * @param {string} props.title - Judul metrik
 * @param {string|number} props.value - Nilai metrik
 * @param {string} [props.subtitle] - Subtitle opsional
 * @param {React.Component} props.icon - Ikon Lucide
 * @param {string} props.iconColor - Warna latar ikon
 */
function StatCard({ title, value, subtitle, icon: Icon, iconColor }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-500 font-medium">{title}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
            {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
          </div>
          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${iconColor}`}>
            <Icon className="h-5 w-5 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

/**
 * Komponen DashboardPage menampilkan ringkasan aktivitas belajar.
 *
 * Menggunakan data dari API progress untuk menampilkan stat cards,
 * grafik aktivitas harian, distribusi mata pelajaran, dan tugas mendatang.
 */
export default function DashboardPage() {
  const { user } = useAuth()
  const { data: stats, isLoading: statsLoading } = useProgressStats()
  const { data: weeklyHours, isLoading: weeklyLoading } = useStudyHoursWeekly()
  const { data: distribution, isLoading: distLoading } = useSubjectDistribution()

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Selamat Datang, {user?.name?.split(' ')[0]}!
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Pantau aktivitas belajar Anda hari ini
          </p>
        </div>
        <Link to="/study-sessions">
          <Button size="sm">
            <Plus className="h-4 w-4" />
            Sesi Baru
          </Button>
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Jam Belajar Minggu Ini"
          value={statsLoading ? '...' : `${stats?.weekly_hours ?? 0} Jam`}
          subtitle="Minggu berjalan"
          icon={Clock}
          iconColor="bg-blue-500"
        />
        <StatCard
          title="Total Sesi Belajar"
          value={statsLoading ? '...' : `${stats?.total_sessions ?? 0} Sesi`}
          subtitle="Semua waktu"
          icon={BookOpen}
          iconColor="bg-indigo-500"
        />
        <StatCard
          title="Tugas Selesai"
          value={statsLoading ? '...' : `${stats?.completed_tasks ?? 0} Tugas`}
          subtitle={statsLoading ? '' : `dari ${stats?.total_tasks ?? 0} total`}
          icon={CheckSquare}
          iconColor="bg-green-500"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart - Aktivitas Harian */}
        <Card>
          <CardHeader>
            <CardTitle>Aktivitas Belajar Harian</CardTitle>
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
            ) : distribution?.length === 0 ? (
              <div className="h-48 flex items-center justify-center text-slate-400 text-sm">
                Belum ada data sesi belajar
              </div>
            ) : (
              <SubjectPieChart data={distribution || []} />
            )}
          </CardContent>
        </Card>
      </div>

      {/* Tugas Mendatang */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Tugas Mendatang</CardTitle>
            <Link to="/assignments">
              <Button variant="outline" size="sm">Lihat Semua</Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          {statsLoading ? (
            <p className="text-sm text-slate-400">Memuat...</p>
          ) : !stats?.upcoming_tasks?.length ? (
            <div className="text-center py-8 text-slate-400">
              <CheckSquare className="h-10 w-10 mx-auto mb-2 opacity-30" />
              <p className="text-sm">Tidak ada tugas mendatang dalam 7 hari ke depan</p>
            </div>
          ) : (
            <div className="space-y-3">
              {stats.upcoming_tasks.map((task) => {
                const daysLeft = getDaysUntilDue(task.due_date)
                return (
                  <div
                    key={task.id}
                    className="flex items-center justify-between rounded-lg border border-slate-100 p-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="h-2.5 w-2.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: task.subject?.color || '#94A3B8' }}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-900 truncate">{task.title}</p>
                        <p className="text-xs text-slate-400">{task.subject?.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                      <Badge className={getPriorityColor(task.priority)}>
                        {getPriorityLabel(task.priority)}
                      </Badge>
                      <span className={`text-xs font-medium ${daysLeft === 0 ? 'text-red-500' : daysLeft <= 2 ? 'text-orange-500' : 'text-slate-400'}`}>
                        {daysLeft === 0 ? 'Hari ini' : daysLeft < 0 ? 'Terlambat' : `${daysLeft} hari lagi`}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
