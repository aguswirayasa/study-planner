/**
 * Service untuk operasi autentikasi pengguna.
 *
 * Menyediakan fungsi untuk registrasi, login, logout, dan
 * mendapatkan profil pengguna yang sedang login.
 *
 * @module services/authService
 */
import apiClient from './api'

/**
 * @typedef {object} AuthResponse
 * @property {boolean} success - Status keberhasilan request
 * @property {string} message - Pesan dari server
 * @property {object} data - Data response berisi user dan token
 */

/**
 * Mendaftarkan pengguna baru ke dalam sistem.
 *
 * @param {object} userData - Data pendaftaran pengguna
 * @param {string} userData.name - Nama lengkap pengguna
 * @param {string} userData.email - Alamat email pengguna
 * @param {string} userData.password - Password (min 8 karakter)
 * @param {string} userData.password_confirmation - Konfirmasi password
 * @returns {Promise<AuthResponse>} Response dengan user dan token
 */
export async function register(userData) {
  const response = await apiClient.post('/register', userData)
  return response.data
}

/**
 * Melakukan login dengan email dan password.
 *
 * Menyimpan token dan data user ke localStorage setelah berhasil login.
 *
 * @param {object} credentials - Kredensial login
 * @param {string} credentials.email - Email pengguna
 * @param {string} credentials.password - Password pengguna
 * @returns {Promise<AuthResponse>} Response dengan user dan token
 */
export async function login(credentials) {
  const response = await apiClient.post('/login', credentials)
  if (response.data.success) {
    localStorage.setItem('auth_token', response.data.data.token)
    localStorage.setItem('auth_user', JSON.stringify(response.data.data.user))
  }
  return response.data
}

/**
 * Melakukan logout dan menghapus token dari localStorage.
 *
 * @returns {Promise<object>} Response konfirmasi logout
 */
export async function logout() {
  try {
    await apiClient.post('/logout')
  } finally {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth_user')
  }
}

/**
 * Mendapatkan data profil pengguna yang sedang login.
 *
 * @returns {Promise<object>} Data pengguna
 */
export async function getCurrentUser() {
  const response = await apiClient.get('/user')
  return response.data
}

/**
 * Memeriksa apakah pengguna sedang login (ada token di localStorage).
 *
 * @returns {boolean} True jika pengguna sedang login
 */
export function isAuthenticated() {
  return !!localStorage.getItem('auth_token')
}

/**
 * Mendapatkan data pengguna dari localStorage.
 *
 * @returns {object|null} Data pengguna atau null jika tidak ada
 */
export function getStoredUser() {
  const user = localStorage.getItem('auth_user')
  return user ? JSON.parse(user) : null
}
