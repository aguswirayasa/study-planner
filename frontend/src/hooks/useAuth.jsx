/**
 * Custom hook untuk manajemen state autentikasi.
 *
 * Menyediakan state dan fungsi untuk login, logout, dan registrasi.
 * Data pengguna tersimpan di context melalui AuthContext.
 *
 * @module hooks/useAuth
 */
import { useState, useEffect, createContext, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  login as loginService,
  logout as logoutService,
  register as registerService,
  getStoredUser,
  isAuthenticated,
} from '@/services/authService'

/**
 * Context untuk menyimpan state autentikasi global.
 */
const AuthContext = createContext(null)

/**
 * Provider komponen untuk AuthContext.
 * Harus membungkus seluruh aplikasi agar auth state tersedia di mana-mana.
 *
 * @param {object} props
 * @param {React.ReactNode} props.children - Komponen anak
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser())
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Array state pengguna: null = belum login, object = sudah login
  const authenticated = isAuthenticated() && !!user

  /**
   * Melakukan login dan menyimpan state pengguna.
   *
   * @param {object} credentials - Email dan password
   * @returns {Promise<boolean>} True jika berhasil
   */
  async function login(credentials) {
    setLoading(true)
    setError(null)
    try {
      const data = await loginService(credentials)
      setUser(data.data.user)
      return true
    } catch (err) {
      const message = err.response?.data?.message || 'Login gagal. Coba lagi.'
      setError(message)
      return false
    } finally {
      setLoading(false)
    }
  }

  /**
   * Melakukan registrasi dan login otomatis.
   *
   * @param {object} userData - Data pendaftaran
   * @returns {Promise<boolean>} True jika berhasil
   */
  async function register(userData) {
    setLoading(true)
    setError(null)
    try {
      const data = await registerService(userData)
      localStorage.setItem('auth_token', data.data.token)
      localStorage.setItem('auth_user', JSON.stringify(data.data.user))
      setUser(data.data.user)
      return true
    } catch (err) {
      const errors = err.response?.data?.errors
      const message = err.response?.data?.message || 'Registrasi gagal.'
      setError(errors || message)
      return false
    } finally {
      setLoading(false)
    }
  }

  /**
   * Melakukan logout dan membersihkan state.
   */
  async function logout() {
    setLoading(true)
    try {
      await logoutService()
    } finally {
      setUser(null)
      setLoading(false)
    }
  }

  return (
    <AuthContext.Provider value={{ user, authenticated, loading, error, login, register, logout, setError }}>
      {children}
    </AuthContext.Provider>
  )
}

/**
 * Hook untuk mengakses state dan fungsi autentikasi.
 *
 * @returns {{ user: object, authenticated: boolean, loading: boolean, error: string|null, login: Function, register: Function, logout: Function }}
 */
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider')
  }
  return context
}
