/**
 * Custom hooks untuk fetching data sesi belajar menggunakan React Query.
 *
 * @module hooks/useStudySessions
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getStudySessions,
  createStudySession,
  updateStudySession,
  deleteStudySession,
} from '@/services/studySessionService'

/** Query key untuk sesi belajar */
export const SESSIONS_KEY = ['study-sessions']

/**
 * Hook untuk mendapatkan semua sesi belajar dengan filter opsional.
 *
 * @param {object} [filters] - Filter pencarian (date_from, date_to, subject_id)
 * @returns {import('@tanstack/react-query').UseQueryResult}
 */
export function useStudySessions(filters = {}) {
  return useQuery({
    queryKey: [...SESSIONS_KEY, filters],
    queryFn: () => getStudySessions(filters),
    staleTime: 2 * 60 * 1000, // 2 menit cache
  })
}

/**
 * Hook untuk membuat sesi belajar baru.
 *
 * @returns {import('@tanstack/react-query').UseMutationResult}
 */
export function useCreateStudySession() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createStudySession,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SESSIONS_KEY })
    },
  })
}

/**
 * Hook untuk memperbarui sesi belajar.
 *
 * @returns {import('@tanstack/react-query').UseMutationResult}
 */
export function useUpdateStudySession() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => updateStudySession(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SESSIONS_KEY })
    },
  })
}

/**
 * Hook untuk menghapus sesi belajar.
 *
 * @returns {import('@tanstack/react-query').UseMutationResult}
 */
export function useDeleteStudySession() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteStudySession,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SESSIONS_KEY })
    },
  })
}
