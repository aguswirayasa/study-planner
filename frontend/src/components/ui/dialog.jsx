/**
 * Komponen Dialog/Modal untuk Study Planner.
 *
 * Modal overlay yang menampilkan konten dialog di atas halaman utama.
 * Menggunakan portal rendering untuk memastikan tampilan di atas semua elemen.
 */
import { useEffect } from 'react'
import { cn } from '@/lib/utils'
import { X } from 'lucide-react'

/**
 * Komponen Dialog utama.
 *
 * @param {object} props - Props komponen
 * @param {boolean} props.open - Status buka/tutup dialog
 * @param {Function} props.onClose - Handler untuk menutup dialog
 * @param {React.ReactNode} props.children - Konten dialog
 */
export function Dialog({ open, onClose, children }) {
  // Mencegah scroll pada body saat dialog terbuka
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay background */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Dialog content */}
      <div className="relative z-10 w-full max-h-[90vh] overflow-y-auto">
        {children}
      </div>
    </div>
  )
}

/**
 * Container konten dialog dengan styling kartu.
 *
 * @param {object} props - Props komponen
 * @param {string} [props.className] - Class tambahan
 */
export function DialogContent({ className, children, ...props }) {
  return (
    <div
      className={cn(
        'relative mx-auto w-full max-w-lg rounded-xl bg-white p-6 shadow-xl',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

/**
 * Header dialog dengan judul dan tombol tutup.
 *
 * @param {object} props - Props komponen
 * @param {Function} props.onClose - Handler untuk menutup dialog
 */
export function DialogHeader({ className, onClose, ...props }) {
  return (
    <div
      className={cn('flex items-center justify-between mb-4', className)}
      {...props}
    >
      {props.children}
      {onClose && (
        <button
          onClick={onClose}
          className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}

/**
 * Judul dialog.
 */
export function DialogTitle({ className, ...props }) {
  return (
    <h2
      className={cn('text-lg font-semibold text-slate-900', className)}
      {...props}
    />
  )
}

/**
 * Footer dialog dengan tombol aksi.
 */
export function DialogFooter({ className, ...props }) {
  return (
    <div
      className={cn('flex justify-end gap-3 mt-6', className)}
      {...props}
    />
  )
}
