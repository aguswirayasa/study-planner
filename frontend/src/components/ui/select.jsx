/**
 * Komponen Select (dropdown) untuk Study Planner.
 *
 * Dropdown pilihan dengan styling yang konsisten menggunakan
 * elemen select HTML native untuk kompatibilitas maksimal.
 */
import { cn } from '@/lib/utils'
import { ChevronDown } from 'lucide-react'

/**
 * Komponen Select wrapper dengan styling kustom.
 *
 * @param {object} props - Props komponen
 * @param {string} [props.className] - Class tambahan
 * @param {string} [props.value] - Nilai yang dipilih
 * @param {Function} [props.onChange] - Handler perubahan nilai
 */
export function Select({ className, children, ...props }) {
  return (
    <div className="relative">
      <select
        className={cn(
          'flex h-9 w-full appearance-none rounded-lg border border-slate-200 bg-white px-3 py-1 pr-8 text-sm text-slate-900',
          'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
    </div>
  )
}

/**
 * Komponen Textarea untuk Study Planner.
 *
 * @param {object} props - Props komponen
 * @param {string} [props.className] - Class tambahan
 */
export function Textarea({ className, ...props }) {
  return (
    <textarea
      className={cn(
        'flex min-h-[80px] w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 resize-none',
        'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
}
