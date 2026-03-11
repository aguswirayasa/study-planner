/**
 * Service untuk operasi CRUD sesi belajar (study sessions).
 *
 * Menyediakan fungsi untuk mengelola sesi belajar pengguna
 * dengan dukungan filter berdasarkan tanggal dan mata pelajaran.
 *
 * @module services/studySessionService
 */
import apiClient from './api'

/**
 * @typedef {object} StudySession
 * @property {number} id - ID sesi belajar
 * @property {number} user_id - ID pengguna pemilik
 * @property {number} subject_id - ID mata pelajaran
 * @property {object} subject - Data mata pelajaran (relasi)
 * @property {string} topic - Topik yang dipelajari
 * @property {string} session_date - Tanggal sesi (YYYY-MM-DD)
 * @property {number} duration_minutes - Durasi dalam menit
 * @property {string|null} notes - Catatan opsional
 */

/**
 * @typedef {object} SessionFilter
 * @property {string} [date_from] - Filter tanggal mulai (YYYY-MM-DD)
 * @property {string} [date_to] - Filter tanggal akhir (YYYY-MM-DD)
 * @property {number} [subject_id] - Filter berdasarkan mata pelajaran
 */

/**
 * Mendapatkan semua sesi belajar dengan filter opsional.
 *
 * @param {SessionFilter} [filters] - Filter pencarian
 * @returns {Promise<StudySession[]>} Array sesi belajar
 */
export async function getStudySessions(filters = {}) {
  const params = new URLSearchParams()
  if (filters.date_from) params.append('date_from', filters.date_from)
  if (filters.date_to) params.append('date_to', filters.date_to)
  if (filters.subject_id) params.append('subject_id', filters.subject_id)

  const response = await apiClient.get(`/study-sessions?${params.toString()}`)
  return response.data.data
}

/**
 * Membuat sesi belajar baru.
 *
 * @param {object} sessionData - Data sesi belajar
 * @param {number} sessionData.subject_id - ID mata pelajaran
 * @param {string} sessionData.topic - Topik pembahasan
 * @param {string} sessionData.session_date - Tanggal sesi
 * @param {number} sessionData.duration_minutes - Durasi dalam menit
 * @param {string} [sessionData.notes] - Catatan opsional
 * @returns {Promise<StudySession>} Data sesi belajar yang dibuat
 */
export async function createStudySession(sessionData) {
  const response = await apiClient.post('/study-sessions', sessionData)
  return response.data.data
}

/**
 * Memperbarui sesi belajar yang sudah ada.
 *
 * @param {number} id - ID sesi belajar
 * @param {object} sessionData - Data yang akan diperbarui
 * @returns {Promise<StudySession>} Data sesi belajar yang diperbarui
 */
export async function updateStudySession(id, sessionData) {
  const response = await apiClient.put(`/study-sessions/${id}`, sessionData)
  return response.data.data
}

/**
 * Menghapus sesi belajar.
 *
 * @param {number} id - ID sesi belajar
 * @returns {Promise<void>}
 */
export async function deleteStudySession(id) {
  await apiClient.delete(`/study-sessions/${id}`)
}
