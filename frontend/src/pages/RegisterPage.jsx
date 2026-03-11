/**
 * Halaman Registrasi aplikasi Study Planner.
 *
 * Menampilkan form pendaftaran akun baru dengan validasi lengkap
 * dan mengarahkan ke dashboard setelah berhasil mendaftar.
 *
 * @module pages/RegisterPage
 */
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import { BookMarked, Eye, EyeOff } from 'lucide-react'

/**
 * Komponen halaman Registrasi.
 *
 * Menerapkan validasi form dengan pengecekan kekuatan password dan
 * konfirmasi password. Error dari server ditampilkan per field.
 */
export default function RegisterPage() {
  const navigate = useNavigate()
  const { register, loading, error, setError } = useAuth()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [formErrors, setFormErrors] = useState({})

  /**
   * Menangani perubahan input form.
   */
  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }))
    }
    if (error) setError(null)
  }

  /**
   * Validasi semua field form registrasi.
   *
   * @returns {boolean} True jika semua field valid
   */
  function validate() {
    const errors = {}
    if (!formData.name.trim()) errors.name = 'Nama wajib diisi.'
    if (!formData.email) errors.email = 'Email wajib diisi.'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'Format email tidak valid.'
    if (!formData.password) errors.password = 'Password wajib diisi.'
    else if (formData.password.length < 8) errors.password = 'Password minimal 8 karakter.'
    if (!formData.password_confirmation) errors.password_confirmation = 'Konfirmasi password wajib diisi.'
    else if (formData.password !== formData.password_confirmation)
      errors.password_confirmation = 'Konfirmasi password tidak cocok.'
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  /**
   * Menangani submit form registrasi.
   */
  async function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return

    const success = await register(formData)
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
          <p className="text-slate-500 mt-1">Buat akun baru Anda</p>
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

                {/* Field Nama */}
                <div className="space-y-1.5">
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Masukkan nama lengkap"
                    value={formData.name}
                    onChange={handleChange}
                    className={formErrors.name ? 'border-red-300' : ''}
                    autoComplete="name"
                  />
                  {formErrors.name && (
                    <p className="text-xs text-red-500">{formErrors.name}</p>
                  )}
                </div>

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
                    className={formErrors.email ? 'border-red-300' : ''}
                    autoComplete="email"
                  />
                  {formErrors.email && (
                    <p className="text-xs text-red-500">{formErrors.email}</p>
                  )}
                  {typeof error === 'object' && error?.email && (
                    <p className="text-xs text-red-500">{error.email[0]}</p>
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
                      placeholder="Minimal 8 karakter"
                      value={formData.password}
                      onChange={handleChange}
                      className={`pr-10 ${formErrors.password ? 'border-red-300' : ''}`}
                      autoComplete="new-password"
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

                {/* Field Konfirmasi Password */}
                <div className="space-y-1.5">
                  <Label htmlFor="password_confirmation">Konfirmasi Password</Label>
                  <div className="relative">
                    <Input
                      id="password_confirmation"
                      name="password_confirmation"
                      type={showConfirm ? 'text' : 'password'}
                      placeholder="Ulangi password"
                      value={formData.password_confirmation}
                      onChange={handleChange}
                      className={`pr-10 ${formErrors.password_confirmation ? 'border-red-300' : ''}`}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {formErrors.password_confirmation && (
                    <p className="text-xs text-red-500">{formErrors.password_confirmation}</p>
                  )}
                </div>

                {/* Tombol Daftar */}
                <Button
                  type="submit"
                  className="w-full"
                  disabled={loading}
                >
                  {loading ? 'Memproses...' : 'Daftar'}
                </Button>
              </div>
            </form>

            {/* Link ke halaman login */}
            <p className="text-center text-sm text-slate-500 mt-4">
              Sudah punya akun?{' '}
              <Link to="/login" className="text-blue-500 font-medium hover:text-blue-600">
                Masuk
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
