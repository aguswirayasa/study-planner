/**
 * Custom hooks untuk fetching data tugas menggunakan React Query.
 *
 * @module hooks/useAssignments
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getAssignments,
  createAssignment,
  updateAssignment,
  toggleAssignmentStatus,
  deleteAssignment,
} from '@/services/assignmentService'

/** Query key untuk tugas */
export const ASSIGNMENTS_KEY = ['assignments']

/**
 * Hook untuk mendapatkan semua tugas.
 *
 * @returns {import('@tanstack/react-query').UseQueryResult}
 */
export function useAssignments() {
  return useQuery({
    queryKey: ASSIGNMENTS_KEY,
    queryFn: getAssignments,
    staleTime: 2 * 60 * 1000,
  })
}

/**
 * Hook untuk membuat tugas baru.
 *
 * @returns {import('@tanstack/react-query').UseMutationResult}
 */
export function useCreateAssignment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createAssignment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ASSIGNMENTS_KEY })
    },
  })
}

/**
 * Hook untuk memperbarui tugas.
 *
 * @returns {import('@tanstack/react-query').UseMutationResult}
 */
export function useUpdateAssignment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => updateAssignment(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ASSIGNMENTS_KEY })
    },
  })
}

/**
 * Hook untuk mengubah status tugas (toggle selesai/belum).
 *
 * @returns {import('@tanstack/react-query').UseMutationResult}
 */
export function useToggleAssignment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }) => toggleAssignmentStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ASSIGNMENTS_KEY })
    },
  })
}

/**
 * Hook untuk menghapus tugas.
 *
 * @returns {import('@tanstack/react-query').UseMutationResult}
 */
export function useDeleteAssignment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteAssignment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ASSIGNMENTS_KEY })
    },
  })
}
