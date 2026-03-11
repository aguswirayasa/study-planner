/**
 * Komponen Input untuk Study Planner.
 *
 * Input teks yang dapat dikustomisasi dengan styling yang konsisten
 * sesuai panduan desain aplikasi.
 */
import { cn } from '@/lib/utils'

/**
 * Komponen Input yang menerima semua props standar input HTML.
 *
 * @param {object} props - Props komponen
 * @param {string} [props.className] - Class tambahan
 * @param {string} [props.type] - Tipe input HTML
 */
export function Input({ className, type = 'text', ...props }) {
  return (
    <input
      type={type}
      className={cn(
        'flex h-9 w-full rounded-lg border border-slate-200 bg-white px-3 py-1 text-sm text-slate-900 placeholder:text-slate-400',
        'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
}
