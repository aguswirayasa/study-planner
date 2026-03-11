/**
 * Komponen Label untuk Study Planner.
 *
 * Label teks untuk elemen form dengan styling yang konsisten.
 */
import { cn } from '@/lib/utils'

/**
 * Komponen Label yang mengikuti styling standar form.
 *
 * @param {object} props - Props komponen
 * @param {string} [props.className] - Class tambahan
 * @param {string} [props.htmlFor] - ID elemen yang dilabeli
 */
export function Label({ className, ...props }) {
  return (
    <label
      className={cn(
        'text-sm font-medium leading-none text-slate-700 peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
        className
      )}
      {...props}
    />
  )
}
