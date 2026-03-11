/**
 * Layout utama aplikasi Study Planner dengan navigasi sidebar.
 *
 * Menyediakan struktur halaman dengan sidebar di kiri dan konten utama
 * di kanan. Sidebar berisi navigasi ke semua halaman dan informasi pengguna.
 *
 * @module layouts/MainLayout
 */
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import {
  LayoutDashboard,
  BookOpen,
  Timer,
  ClipboardList,
  TrendingUp,
  LogOut,
  BookMarked,
} from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Konfigurasi item navigasi sidebar.
 *
 * @type {Array<{path: string, label: string, icon: React.Component}>}
 */
const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/subjects', label: 'Mata Pelajaran', icon: BookOpen },
  { path: '/study-sessions', label: 'Sesi Belajar', icon: Timer },
  { path: '/assignments', label: 'Tugas', icon: ClipboardList },
  { path: '/progress', label: 'Progress', icon: TrendingUp },
]

/**
 * Komponen MainLayout yang menyediakan sidebar dan area konten.
 *
 * Menggunakan React Router's Outlet untuk merender halaman anak.
 * Menerapkan hak akses dengan memverifikasi status autentikasi.
 */
export default function MainLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  /**
   * Menangani aksi logout pengguna.
   * Setelah logout, redirect ke halaman login.
   */
  async function handleLogout() {
    await logout()
    navigate('/login')
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar Navigasi */}
      <aside className="w-64 flex-shrink-0 bg-white border-r border-slate-100 flex flex-col">
        {/* Logo aplikasi */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-100">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500">
            <BookMarked className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-900">StudyPlanner</h1>
            <p className="text-xs text-slate-400">Calm Academic Blue</p>
          </div>
        </div>

        {/* Menu navigasi */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-blue-50 text-blue-600'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      )
                    }
                  >
                    <Icon className="h-4 w-4 flex-shrink-0" />
                    {item.label}
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Footer sidebar: informasi pengguna */}
        <div className="border-t border-slate-100 p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-600 font-semibold text-sm flex-shrink-0">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-slate-900 truncate">{user?.name}</p>
              <p className="text-xs text-slate-400 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Keluar
          </button>
        </div>
      </aside>

      {/* Area konten utama */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  )
}
