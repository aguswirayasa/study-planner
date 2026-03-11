/**
 * Komponen Badge untuk Study Planner.
 *
 * Badge/chip kecil untuk menampilkan status, prioritas, atau label.
 * Mendukung berbagai varian warna.
 */
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/**
 * Definisi varian untuk komponen Badge.
 */
const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
  {
    variants: {
      variant: {
        default:
          'bg-blue-100 text-blue-700',
        secondary:
          'bg-slate-100 text-slate-700',
        success:
          'bg-green-100 text-green-700',
        warning:
          'bg-orange-100 text-orange-700',
        destructive:
          'bg-red-100 text-red-700',
        outline:
          'border border-slate-200 text-slate-700',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

/**
 * Komponen Badge untuk menampilkan status atau label singkat.
 *
 * @param {object} props - Props komponen
 * @param {string} [props.variant] - Varian warna badge
 * @param {string} [props.className] - Class tambahan
 */
export function Badge({ className, variant, ...props }) {
  return (
    <div
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { badgeVariants }
