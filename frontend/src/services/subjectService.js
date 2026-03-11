/**
 * Service untuk operasi CRUD mata pelajaran (subjects).
 *
 * Menyediakan fungsi untuk mengelola mata pelajaran milik pengguna
 * yang sedang login.
 *
 * @module services/subjectService
 */
import apiClient from './api'

/**
 * @typedef {object} Subject
 * @property {number} id - ID mata pelajaran
 * @property {number} user_id - ID pengguna pemilik
 * @property {string} name - Nama mata pelajaran
 * @property {string} color - Warna label dalam format hex (#RRGGBB)
 */

/**
 * Mendapatkan semua mata pelajaran milik pengguna yang sedang login.
 *
 * @returns {Promise<Subject[]>} Array mata pelajaran
 */
export async function getSubjects() {
  const response = await apiClient.get('/subjects')
  return response.data.data
}

/**
 * Membuat mata pelajaran baru.
 *
 * @param {object} subjectData - Data mata pelajaran
 * @param {string} subjectData.name - Nama mata pelajaran
 * @param {string} subjectData.color - Warna label (hex)
 * @returns {Promise<Subject>} Data mata pelajaran yang dibuat
 */
export async function createSubject(subjectData) {
  const response = await apiClient.post('/subjects', subjectData)
  return response.data.data
}

/**
 * Memperbarui mata pelajaran yang sudah ada.
 *
 * @param {number} id - ID mata pelajaran
 * @param {object} subjectData - Data yang akan diperbarui
 * @returns {Promise<Subject>} Data mata pelajaran yang diperbarui
 */
export async function updateSubject(id, subjectData) {
  const response = await apiClient.put(`/subjects/${id}`, subjectData)
  return response.data.data
}

/**
 * Menghapus mata pelajaran.
 *
 * @param {number} id - ID mata pelajaran
 * @returns {Promise<void>}
 */
export async function deleteSubject(id) {
  await apiClient.delete(`/subjects/${id}`)
}
