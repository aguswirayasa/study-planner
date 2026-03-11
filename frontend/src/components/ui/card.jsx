/**
 * Komponen Card untuk Study Planner.
 *
 * Menyediakan container berbasis kartu dengan bayangan halus dan
 * sudut membulat sesuai desain "Calm Academic Blue".
 */
import { cn } from '@/lib/utils'

/**
 * Komponen Card - container utama dengan gaya kartu.
 *
 * @param {object} props - Props komponen
 * @param {string} [props.className] - Class tambahan
 */
export function Card({ className, ...props }) {
  return (
    <div
      className={cn(
        'rounded-xl border border-slate-100 bg-white shadow-sm',
        className
      )}
      {...props}
    />
  )
}

/**
 * Header kartu dengan padding dan border bawah.
 */
export function CardHeader({ className, ...props }) {
  return (
    <div
      className={cn('flex flex-col space-y-1.5 p-6', className)}
      {...props}
    />
  )
}

/**
 * Judul kartu dengan styling tipografi.
 */
export function CardTitle({ className, ...props }) {
  return (
    <h3
      className={cn(
        'text-base font-semibold leading-none tracking-tight text-slate-900',
        className
      )}
      {...props}
    />
  )
}

/**
 * Deskripsi kartu dengan warna teks sekunder.
 */
export function CardDescription({ className, ...props }) {
  return (
    <p
      className={cn('text-sm text-slate-500', className)}
      {...props}
    />
  )
}

/**
 * Konten utama kartu dengan padding standar.
 */
export function CardContent({ className, ...props }) {
  return (
    <div className={cn('p-6 pt-0', className)} {...props} />
  )
}

/**
 * Footer kartu dengan border atas.
 */
export function CardFooter({ className, ...props }) {
  return (
    <div
      className={cn('flex items-center p-6 pt-0', className)}
      {...props}
    />
  )
}
