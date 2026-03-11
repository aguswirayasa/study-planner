/**
 * Custom hooks untuk fetching data progress belajar menggunakan React Query.
 *
 * @module hooks/useProgress
 */
import { useQuery } from '@tanstack/react-query'
import {
  getStudyHoursWeekly,
  getSubjectDistribution,
  getProgressStats,
} from '@/services/progressService'

/**
 * Hook untuk mendapatkan data jam belajar minggu ini (untuk Bar Chart).
 *
 * @returns {import('@tanstack/react-query').UseQueryResult}
 */
export function useStudyHoursWeekly() {
  return useQuery({
    queryKey: ['progress', 'weekly-hours'],
    queryFn: getStudyHoursWeekly,
    staleTime: 5 * 60 * 1000,
  })
}

/**
 * Hook untuk mendapatkan distribusi mata pelajaran (untuk Pie Chart).
 *
 * @returns {import('@tanstack/react-query').UseQueryResult}
 */
export function useSubjectDistribution() {
  return useQuery({
    queryKey: ['progress', 'subject-distribution'],
    queryFn: getSubjectDistribution,
    staleTime: 5 * 60 * 1000,
  })
}

/**
 * Hook untuk mendapatkan statistik progress lengkap.
 *
 * @returns {import('@tanstack/react-query').UseQueryResult}
 */
export function useProgressStats() {
  return useQuery({
    queryKey: ['progress', 'stats'],
    queryFn: getProgressStats,
    staleTime: 2 * 60 * 1000,
  })
}
