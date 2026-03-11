/**
 * Konfigurasi Axios untuk komunikasi dengan Laravel API backend.
 *
 * Mengatur base URL, headers default, dan interceptors untuk
 * menangani autentikasi token dan error response secara global.
 *
 * @module services/api
 */
import axios from 'axios'

/** URL dasar Laravel API backend */
const API_BASE_URL = 'http://localhost:8000/api'

/**
 * Instance Axios yang sudah dikonfigurasi untuk Study Planner API.
 * Semua request API menggunakan instance ini.
 */
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: false,
})

/**
 * Request interceptor: Menambahkan token autentikasi ke setiap request.
 * Token diambil dari localStorage jika tersedia.
 */
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

/**
 * Response interceptor: Menangani error autentikasi secara global.
 * Jika token expired (401), otomatis redirect ke halaman login.
 */
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token')
      localStorage.removeItem('auth_user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default apiClient
