/**
 * Utility functions untuk Study Planner frontend.
 *
 * Menyediakan fungsi pembantu yang digunakan di seluruh aplikasi,
 * termasuk penggabungan class names dengan Tailwind CSS.
 */
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Menggabungkan class names dengan dukungan penuh untuk Tailwind CSS.
 * Menggunakan clsx untuk kondisional dan twMerge untuk menghindari konflik.
 *
 * @param {...(string|object|Array)} inputs - Class names yang akan digabungkan
 * @returns {string} String class yang sudah digabungkan
 *
 * @example
 * cn('px-4 py-2', isActive && 'bg-blue-500', 'rounded-lg')
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

/**
 * Memformat menit menjadi string jam dan menit yang mudah dibaca.
 *
 * @param {number} minutes - Jumlah menit
 * @returns {string} Format "X jam Y menit" atau "Y menit"
 */
export function formatDuration(minutes) {
  if (!minutes || minutes <= 0) return '0 menit'
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  if (hours === 0) return `${mins} menit`
  if (mins === 0) return `${hours} jam`
  return `${hours} jam ${mins} menit`
}

/**
 * Memformat tanggal ISO menjadi format Indonesia.
 *
 * @param {string} dateString - String tanggal ISO
 * @returns {string} Format "DD Bulan YYYY"
 */
export function formatDate(dateString) {
  if (!dateString) return '-'
  const date = new Date(dateString)
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

/**
 * Mendapatkan label prioritas dalam Bahasa Indonesia.
 *
 * @param {string} priority - Nilai prioritas ('low', 'medium', 'high')
 * @returns {string} Label dalam Bahasa Indonesia
 */
export function getPriorityLabel(priority) {
  const labels = {
    low: 'Rendah',
    medium: 'Sedang',
    high: 'Tinggi',
  }
  return labels[priority] || priority
}

/**
 * Mendapatkan warna badge berdasarkan prioritas tugas.
 *
 * @param {string} priority - Nilai prioritas ('low', 'medium', 'high')
 * @returns {string} Class Tailwind untuk warna badge
 */
export function getPriorityColor(priority) {
  const colors = {
    low: 'bg-slate-100 text-slate-700',
    medium: 'bg-blue-100 text-blue-700',
    high: 'bg-red-100 text-red-700',
  }
  return colors[priority] || 'bg-slate-100 text-slate-700'
}

/**
 * Mendapatkan warna badge berdasarkan status tugas.
 *
 * @param {string} status - Nilai status ('pending', 'completed')
 * @returns {string} Class Tailwind untuk warna badge
 */
export function getStatusColor(status) {
  const colors = {
    pending: 'bg-orange-100 text-orange-700',
    completed: 'bg-green-100 text-green-700',
  }
  return colors[status] || 'bg-slate-100 text-slate-700'
}

/**
 * Mendapatkan label status dalam Bahasa Indonesia.
 *
 * @param {string} status - Nilai status ('pending', 'completed')
 * @returns {string} Label dalam Bahasa Indonesia
 */
export function getStatusLabel(status) {
  const labels = {
    pending: 'Menunggu',
    completed: 'Selesai',
  }
  return labels[status] || status
}

/**
 * Menghitung selisih hari antara tanggal deadline dan hari ini.
 *
 * @param {string} dueDateString - String tanggal deadline
 * @returns {number} Jumlah hari (negatif jika sudah lewat)
 */
export function getDaysUntilDue(dueDateString) {
  if (!dueDateString) return 0
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const dueDate = new Date(dueDateString)
  dueDate.setHours(0, 0, 0, 0)
  const diffTime = dueDate - today
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}
