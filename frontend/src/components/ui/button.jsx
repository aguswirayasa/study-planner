/**
 * Komponen Button untuk Study Planner.
 *
 * Mendukung berbagai varian tampilan menggunakan class-variance-authority.
 * Setiap varian dirancang sesuai panduan desain "Calm Academic Blue".
 */
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/**
 * Definisi varian dan ukuran untuk komponen Button.
 */
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'bg-blue-500 text-white hover:bg-blue-600 shadow-sm',
        destructive:
          'bg-red-500 text-white hover:bg-red-600 shadow-sm',
        outline:
          'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900',
        secondary:
          'bg-slate-100 text-slate-700 hover:bg-slate-200',
        ghost:
          'text-slate-700 hover:bg-slate-100 hover:text-slate-900',
        link:
          'text-blue-500 underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-9 px-4 py-2',
        sm: 'h-8 rounded-md px-3 text-xs',
        lg: 'h-10 rounded-lg px-6',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

/**
 * Komponen Button yang dapat dikustomisasi dengan berbagai varian dan ukuran.
 *
 * @param {object} props - Props komponen
 * @param {string} [props.variant] - Varian tampilan button ('default'|'destructive'|'outline'|'secondary'|'ghost'|'link')
 * @param {string} [props.size] - Ukuran button ('default'|'sm'|'lg'|'icon')
 * @param {string} [props.className] - Class tambahan
 * @param {boolean} [props.disabled] - Status disabled
 * @param {Function} [props.onClick] - Handler klik
 */
export function Button({ className, variant, size, ...props }) {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { buttonVariants }
