/**
 * Komponen App utama aplikasi Study Planner.
 *
 * Mengonfigurasi routing aplikasi menggunakan React Router v6.
 * Menerapkan proteksi route: halaman yang memerlukan login akan
 * redirect ke halaman login jika pengguna belum terautentikasi.
 *
 * @module App
 */
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider, useAuth } from '@/hooks/useAuth'

// Layouts
import MainLayout from '@/layouts/MainLayout'

// Pages
import LoginPage from '@/pages/LoginPage'
import RegisterPage from '@/pages/RegisterPage'
import DashboardPage from '@/pages/DashboardPage'
import SubjectsPage from '@/pages/SubjectsPage'
import StudySessionsPage from '@/pages/StudySessionsPage'
import AssignmentsPage from '@/pages/AssignmentsPage'
import ProgressPage from '@/pages/ProgressPage'

/**
 * Konfigurasi React Query client dengan pengaturan cache global.
 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

/**
 * Komponen ProtectedRoute untuk melindungi halaman yang memerlukan autentikasi.
 *
 * Menggunakan kondisi percabangan if untuk menentukan akses:
 * - Jika belum login → redirect ke /login
 * - Jika sudah login → tampilkan komponen
 *
 * @param {object} props
 * @param {React.ReactNode} props.children - Halaman yang dilindungi
 */
function ProtectedRoute({ children }) {
  const { authenticated } = useAuth()
  if (!authenticated) {
    return <Navigate to="/login" replace />
  }
  return children
}

/**
 * Komponen GuestRoute untuk halaman yang hanya dapat diakses pengguna yang belum login.
 *
 * @param {object} props
 * @param {React.ReactNode} props.children - Halaman tamu
 */
function GuestRoute({ children }) {
  const { authenticated } = useAuth()
  if (authenticated) {
    return <Navigate to="/dashboard" replace />
  }
  return children
}

/**
 * Konfigurasi seluruh routing aplikasi Study Planner.
 */
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      {/* Halaman tamu */}
      <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
      <Route path="/register" element={<GuestRoute><RegisterPage /></GuestRoute>} />

      {/* Halaman yang memerlukan autentikasi */}
      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/subjects" element={<SubjectsPage />} />
        <Route path="/study-sessions" element={<StudySessionsPage />} />
        <Route path="/assignments" element={<AssignmentsPage />} />
        <Route path="/progress" element={<ProgressPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

/**
 * Komponen App root yang menggabungkan semua provider global.
 */
export default function App() {
  return (
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </QueryClientProvider>
    </BrowserRouter>
  )
}
