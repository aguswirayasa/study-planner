/**
 * Service untuk mendapatkan data analitik progress belajar.
 *
 * Menyediakan fungsi untuk mengambil data yang digunakan pada
 * grafik dan statistik di dashboard dan halaman progress.
 *
 * @module services/progressService
 */
import apiClient from './api'

/**
 * @typedef {object} WeeklyHoursData
 * @property {string} day - Nama hari (Sen, Sel, dll)
 * @property {string} date - Tanggal (YYYY-MM-DD)
 * @property {number} hours - Jumlah jam belajar
 */

/**
 * @typedef {object} SubjectDistribution
 * @property {string} name - Nama mata pelajaran
 * @property {string} color - Warna label
 * @property {number} total_hours - Total jam belajar
 * @property {number} percentage - Persentase dari total
 */

/**
 * @typedef {object} ProgressStats
 * @property {number} completed_tasks - Jumlah tugas selesai
 * @property {number} total_tasks - Total tugas
 * @property {number} total_hours - Total jam belajar keseluruhan
 * @property {number} total_sessions - Total sesi belajar
 * @property {number} weekly_hours - Jam belajar minggu ini
 * @property {string} top_subject - Mata pelajaran paling sering dipelajari
 * @property {Array} upcoming_tasks - Tugas mendatang
 */

/**
 * Mendapatkan data jam belajar per hari dalam 7 hari terakhir.
 * Digunakan untuk Bar Chart pada dashboard.
 *
 * @returns {Promise<WeeklyHoursData[]>} Data jam belajar mingguan
 */
export async function getStudyHoursWeekly() {
  const response = await apiClient.get('/progress/study-hours-weekly')
  return response.data.data
}

/**
 * Mendapatkan distribusi jam belajar per mata pelajaran.
 * Digunakan untuk Pie Chart.
 *
 * @returns {Promise<SubjectDistribution[]>} Data distribusi mata pelajaran
 */
export async function getSubjectDistribution() {
  const response = await apiClient.get('/progress/subject-distribution')
  return response.data.data
}

/**
 * Mendapatkan statistik dan ringkasan progress belajar.
 * Digunakan untuk stat cards dan metrik.
 *
 * @returns {Promise<ProgressStats>} Data statistik progress
 */
export async function getProgressStats() {
  const response = await apiClient.get('/progress/completed-tasks')
  return response.data.data
}
