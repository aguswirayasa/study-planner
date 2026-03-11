/**
 * Service untuk operasi CRUD tugas (assignments).
 *
 * Menyediakan fungsi untuk mengelola tugas pengguna
 * termasuk mengubah status penyelesaian tugas.
 *
 * @module services/assignmentService
 */
import apiClient from './api'

/**
 * @typedef {object} Assignment
 * @property {number} id - ID tugas
 * @property {number} user_id - ID pengguna pemilik
 * @property {number} subject_id - ID mata pelajaran
 * @property {object} subject - Data mata pelajaran (relasi)
 * @property {string} title - Judul tugas
 * @property {string|null} description - Deskripsi opsional
 * @property {string} due_date - Tanggal deadline (YYYY-MM-DD)
 * @property {'pending'|'completed'} status - Status tugas
 * @property {'low'|'medium'|'high'} priority - Prioritas tugas
 */

/**
 * Mendapatkan semua tugas milik pengguna yang sedang login.
 *
 * @returns {Promise<Assignment[]>} Array tugas
 */
export async function getAssignments() {
  const response = await apiClient.get('/assignments')
  return response.data.data
}

/**
 * Membuat tugas baru.
 *
 * @param {object} assignmentData - Data tugas
 * @param {number} assignmentData.subject_id - ID mata pelajaran
 * @param {string} assignmentData.title - Judul tugas
 * @param {string} [assignmentData.description] - Deskripsi opsional
 * @param {string} assignmentData.due_date - Tanggal deadline
 * @param {'low'|'medium'|'high'} assignmentData.priority - Prioritas
 * @returns {Promise<Assignment>} Data tugas yang dibuat
 */
export async function createAssignment(assignmentData) {
  const response = await apiClient.post('/assignments', assignmentData)
  return response.data.data
}

/**
 * Memperbarui tugas yang sudah ada.
 *
 * @param {number} id - ID tugas
 * @param {object} assignmentData - Data yang akan diperbarui
 * @returns {Promise<Assignment>} Data tugas yang diperbarui
 */
export async function updateAssignment(id, assignmentData) {
  const response = await apiClient.put(`/assignments/${id}`, assignmentData)
  return response.data.data
}

/**
 * Mengubah status tugas menjadi selesai atau kembali ke pending.
 *
 * @param {number} id - ID tugas
 * @param {'pending'|'completed'} status - Status baru
 * @returns {Promise<Assignment>} Data tugas yang diperbarui
 */
export async function toggleAssignmentStatus(id, status) {
  const response = await apiClient.put(`/assignments/${id}`, { status })
  return response.data.data
}

/**
 * Menghapus tugas.
 *
 * @param {number} id - ID tugas
 * @returns {Promise<void>}
 */
export async function deleteAssignment(id) {
  await apiClient.delete(`/assignments/${id}`)
}
