/**
 * Custom hooks untuk fetching data mata pelajaran menggunakan React Query.
 *
 * Menyediakan hooks untuk operasi CRUD mata pelajaran dengan
 * caching dan invalidasi otomatis dari React Query.
 *
 * @module hooks/useSubjects
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getSubjects,
  createSubject,
  updateSubject,
  deleteSubject,
} from '@/services/subjectService'

/** Query key untuk mata pelajaran */
export const SUBJECTS_KEY = ['subjects']

/**
 * Hook untuk mendapatkan semua mata pelajaran.
 *
 * @returns {import('@tanstack/react-query').UseQueryResult} Query result berisi array subjects
 */
export function useSubjects() {
  return useQuery({
    queryKey: SUBJECTS_KEY,
    queryFn: getSubjects,
    staleTime: 5 * 60 * 1000, // 5 menit cache
  })
}

/**
 * Hook untuk membuat mata pelajaran baru.
 *
 * Otomatis invalidasi cache setelah berhasil.
 *
 * @returns {import('@tanstack/react-query').UseMutationResult}
 */
export function useCreateSubject() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createSubject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SUBJECTS_KEY })
    },
  })
}

/**
 * Hook untuk memperbarui mata pelajaran.
 *
 * @returns {import('@tanstack/react-query').UseMutationResult}
 */
export function useUpdateSubject() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => updateSubject(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SUBJECTS_KEY })
    },
  })
}

/**
 * Hook untuk menghapus mata pelajaran.
 *
 * @returns {import('@tanstack/react-query').UseMutationResult}
 */
export function useDeleteSubject() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteSubject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SUBJECTS_KEY })
    },
  })
}
