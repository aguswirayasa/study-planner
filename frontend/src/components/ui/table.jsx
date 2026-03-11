/**
 * Komponen Table untuk Study Planner.
 *
 * Menyediakan komponen tabel yang responsif dengan styling yang konsisten.
 * Terdiri dari beberapa sub-komponen yang dapat dikombinasikan.
 */
import { cn } from '@/lib/utils'

/**
 * Container tabel yang responsif.
 */
export function Table({ className, ...props }) {
  return (
    <div className="relative w-full overflow-auto">
      <table
        className={cn('w-full caption-bottom text-sm', className)}
        {...props}
      />
    </div>
  )
}

/**
 * Header tabel.
 */
export function TableHeader({ className, ...props }) {
  return <thead className={cn('[&_tr]:border-b', className)} {...props} />
}

/**
 * Body tabel.
 */
export function TableBody({ className, ...props }) {
  return (
    <tbody
      className={cn('[&_tr:last-child]:border-0', className)}
      {...props}
    />
  )
}

/**
 * Baris tabel.
 */
export function TableRow({ className, ...props }) {
  return (
    <tr
      className={cn(
        'border-b border-slate-100 transition-colors hover:bg-slate-50/50',
        className
      )}
      {...props}
    />
  )
}

/**
 * Header sel tabel.
 */
export function TableHead({ className, ...props }) {
  return (
    <th
      className={cn(
        'h-10 px-4 text-left align-middle font-medium text-slate-500 [&:has([role=checkbox])]:pr-0',
        className
      )}
      {...props}
    />
  )
}

/**
 * Sel data tabel.
 */
export function TableCell({ className, ...props }) {
  return (
    <td
      className={cn(
        'p-4 align-middle text-slate-700 [&:has([role=checkbox])]:pr-0',
        className
      )}
      {...props}
    />
  )
}

/**
 * Footer tabel.
 */
export function TableFooter({ className, ...props }) {
  return (
    <tfoot
      className={cn('border-t bg-slate-50/50 font-medium', className)}
      {...props}
    />
  )
}
