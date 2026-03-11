/**
 * Halaman Login aplikasi Study Planner.
 *
 * Menampilkan form login dengan validasi client-side dan
 * mengarahkan pengguna ke dashboard setelah berhasil login.
 *
 * @module pages/LoginPage
 */
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { BookMarked, Eye, EyeOff } from 'lucide-react'

/**
 * Komponen halaman Login.
 *
 * Menerapkan validasi form dengan state lokal sebelum mengirim ke API.
 * Menampilkan pesan error dari server jika login gagal.
 */
export default function LoginPage() {
  const navigate = useNavigate()
  const { login, loading, error, setError } = useAuth()

  const [formData, setFormData] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [formErrors, setFormErrors] = useState({})

  /**
   * Menangani perubahan input form.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} e - Event perubahan
   */
  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Hapus error field saat diisi kembali
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }))
    }
    if (error) setError(null)
  }

  /**
   * Validasi form sebelum submit.
   *
   * @returns {boolean} True jika valid
   */
  function validate() {
    const errors = {}
    if (!formData.email) errors.email = 'Email wajib diisi.'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'Format email tidak valid.'
    if (!formData.password) errors.password = 'Password wajib diisi.'
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  /**
   * Menangani submit form login.
   *
   * @param {React.FormEvent} e - Event submit
   */
  async function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return

    const success = await login(formData)
    if (success) {
      navigate('/dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo dan Judul */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-blue-500 mb-4">
            <BookMarked className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">StudyPlanner</h1>
          <p className="text-slate-500 mt-1">Masuk ke akun Anda</p>
        </div>

        <Card>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} noValidate>
              <div className="space-y-4">
                {/* Error umum dari server */}
                {error && typeof error === 'string' && (
                  <div className="rounded-lg bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">
                    {error}
                  </div>
                )}

                {/* Field Email */}
                <div className="space-y-1.5">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="nama@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={formErrors.email ? 'border-red-300 focus:ring-red-500' : ''}
                    autoComplete="email"
                  />
                  {formErrors.email && (
                    <p className="text-xs text-red-500">{formErrors.email}</p>
                  )}
                </div>

                {/* Field Password */}
                <div className="space-y-1.5">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Masukkan password"
                      value={formData.password}
                      onChange={handleChange}
                      className={`pr-10 ${formErrors.password ? 'border-red-300 focus:ring-red-500' : ''}`}
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {formErrors.password && (
                    <p className="text-xs text-red-500">{formErrors.password}</p>
                  )}
                </div>

                {/* Tombol Login */}
                <Button
                  type="submit"
                  className="w-full"
                  disabled={loading}
                >
                  {loading ? 'Memproses...' : 'Masuk'}
                </Button>
              </div>
            </form>

            {/* Link ke halaman registrasi */}
            <p className="text-center text-sm text-slate-500 mt-4">
              Belum punya akun?{' '}
              <Link to="/register" className="text-blue-500 font-medium hover:text-blue-600">
                Daftar
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
