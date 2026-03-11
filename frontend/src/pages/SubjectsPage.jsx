/**
 * Halaman Mata Pelajaran aplikasi Study Planner.
 *
 * Menampilkan daftar mata pelajaran dalam bentuk card grid dengan
 * fitur tambah, edit, dan hapus mata pelajaran.
 *
 * @module pages/SubjectsPage
 */
import { useState } from 'react'
import {
  useSubjects,
  useCreateSubject,
  useUpdateSubject,
  useDeleteSubject,
} from '@/hooks/useSubjects'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Plus, Pencil, Trash2, BookOpen } from 'lucide-react'

/**
 * Pilihan warna label yang tersedia untuk mata pelajaran.
 *
 * @type {Array<{value: string, label: string}>}
 */
const COLOR_OPTIONS = [
  { value: '#3B82F6', label: 'Biru' },
  { value: '#10B981', label: 'Hijau' },
  { value: '#F59E0B', label: 'Kuning' },
  { value: '#8B5CF6', label: 'Ungu' },
  { value: '#EF4444', label: 'Merah' },
  { value: '#6366F1', label: 'Indigo' },
  { value: '#EC4899', label: 'Pink' },
  { value: '#64748B', label: 'Abu-abu' },
]

/** State awal form mata pelajaran */
const INITIAL_FORM = { name: '', color: '#3B82F6' }

/**
 * Komponen SubjectsPage untuk mengelola mata pelajaran.
 *
 * Menggunakan array color options untuk pemilihan warna.
 * Menerapkan kondisi percabangan untuk tampilan form yang berbeda
 * antara mode tambah dan mode edit.
 */
export default function SubjectsPage() {
  const { data: subjects, isLoading } = useSubjects()
  const createSubject = useCreateSubject()
  const updateSubject = useUpdateSubject()
  const deleteSubject = useDeleteSubject()

  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingSubject, setEditingSubject] = useState(null)
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [formErrors, setFormErrors] = useState({})
  const [deleteConfirmId, setDeleteConfirmId] = useState(null)

  /**
   * Membuka dialog tambah mata pelajaran baru.
   */
  function openAddDialog() {
    setEditingSubject(null)
    setFormData(INITIAL_FORM)
    setFormErrors({})
    setDialogOpen(true)
  }

  /**
   * Membuka dialog edit mata pelajaran.
   *
   * @param {object} subject - Data mata pelajaran yang akan diedit
   */
  function openEditDialog(subject) {
    setEditingSubject(subject)
    setFormData({ name: subject.name, color: subject.color })
    setFormErrors({})
    setDialogOpen(true)
  }

  /**
   * Menutup dialog dan mereset state.
   */
  function closeDialog() {
    setDialogOpen(false)
    setEditingSubject(null)
    setFormErrors({})
  }

  /**
   * Validasi form mata pelajaran.
   *
   * @returns {boolean} True jika valid
   */
  function validate() {
    const errors = {}
    if (!formData.name.trim()) errors.name = 'Nama mata pelajaran wajib diisi.'
    if (!formData.color) errors.color = 'Warna wajib dipilih.'
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  /**
   * Menangani submit form (tambah atau edit).
   *
   * Percabangan: jika editingSubject ada, lakukan update; jika tidak, lakukan create.
   */
  async function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return

    if (editingSubject) {
      // Mode edit: update mata pelajaran yang ada
      await updateSubject.mutateAsync({ id: editingSubject.id, data: formData })
    } else {
      // Mode tambah: buat mata pelajaran baru
      await createSubject.mutateAsync(formData)
    }
    closeDialog()
  }

  /**
   * Menangani penghapusan mata pelajaran.
   *
   * @param {number} id - ID mata pelajaran
   */
  async function handleDelete(id) {
    await deleteSubject.mutateAsync(id)
    setDeleteConfirmId(null)
  }

  const isSubmitting = createSubject.isPending || updateSubject.isPending

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Mata Pelajaran</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Kelola daftar mata pelajaran Anda
          </p>
        </div>
        <Button onClick={openAddDialog}>
          <Plus className="h-4 w-4" />
          Tambah Mata Pelajaran
        </Button>
      </div>

      {/* Daftar mata pelajaran */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="pt-6 h-24" />
            </Card>
          ))}
        </div>
      ) : !subjects?.length ? (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-12 text-slate-400">
              <BookOpen className="h-12 w-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm font-medium">Belum ada mata pelajaran</p>
              <p className="text-xs mt-1">Klik tombol Tambah untuk mulai menambahkan mata pelajaran</p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Iterasi array subjects menggunakan map */}
          {subjects.map((subject) => (
            <Card key={subject.id} className="overflow-hidden">
              {/* Header kartu dengan warna mata pelajaran */}
              <div
                className="h-2 w-full"
                style={{ backgroundColor: subject.color }}
              />
              <CardContent className="pt-4 pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="h-8 w-8 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: subject.color + '20' }}
                    >
                      <BookOpen
                        className="h-4 w-4"
                        style={{ color: subject.color }}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{subject.name}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <div
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: subject.color }}
                        />
                        <span className="text-xs text-slate-400">{subject.color}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEditDialog(subject)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => setDeleteConfirmId(subject.id)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Card tambah baru */}
          <button
            onClick={openAddDialog}
            className="flex items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-white p-6 text-slate-400 hover:border-blue-300 hover:text-blue-500 hover:bg-blue-50 transition-colors min-h-[100px]"
          >
            <div className="text-center">
              <Plus className="h-6 w-6 mx-auto mb-1" />
              <span className="text-sm font-medium">Tambah Baru</span>
            </div>
          </button>
        </div>
      )}

      {/* Dialog Tambah/Edit Mata Pelajaran */}
      <Dialog open={dialogOpen} onClose={closeDialog}>
        <DialogContent>
          <DialogHeader onClose={closeDialog}>
            <DialogTitle>
              {editingSubject ? 'Edit Mata Pelajaran' : 'Tambah Mata Pelajaran'}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              {/* Field Nama */}
              <div className="space-y-1.5">
                <Label htmlFor="subject-name">Nama Mata Pelajaran</Label>
                <Input
                  id="subject-name"
                  placeholder="Contoh: Matematika"
                  value={formData.name}
                  onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                  className={formErrors.name ? 'border-red-300' : ''}
                />
                {formErrors.name && (
                  <p className="text-xs text-red-500">{formErrors.name}</p>
                )}
              </div>

              {/* Pilih Warna Label */}
              <div className="space-y-1.5">
                <Label>Warna Label</Label>
                {/* Iterasi array COLOR_OPTIONS menggunakan map */}
                <div className="flex flex-wrap gap-2">
                  {COLOR_OPTIONS.map((color) => (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => setFormData((p) => ({ ...p, color: color.value }))}
                      title={color.label}
                      className={`h-8 w-8 rounded-full transition-transform ${
                        formData.color === color.value
                          ? 'ring-2 ring-offset-2 ring-slate-400 scale-110'
                          : 'hover:scale-110'
                      }`}
                      style={{ backgroundColor: color.value }}
                    />
                  ))}
                </div>
                {formErrors.color && (
                  <p className="text-xs text-red-500">{formErrors.color}</p>
                )}
              </div>

              {/* Preview warna yang dipilih */}
              <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
                <div
                  className="h-6 w-6 rounded-full flex-shrink-0"
                  style={{ backgroundColor: formData.color }}
                />
                <span className="text-sm text-slate-600">
                  {formData.name || 'Nama mata pelajaran'} — {formData.color}
                </span>
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={closeDialog}>
                Batal
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Menyimpan...' : editingSubject ? 'Simpan Perubahan' : 'Simpan Mata Pelajaran'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Dialog Konfirmasi Hapus */}
      <Dialog open={!!deleteConfirmId} onClose={() => setDeleteConfirmId(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader onClose={() => setDeleteConfirmId(null)}>
            <DialogTitle>Hapus Mata Pelajaran</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-slate-600">
            Apakah Anda yakin ingin menghapus mata pelajaran ini? Semua sesi belajar
            dan tugas yang terkait juga akan terhapus.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirmId(null)}>
              Batal
            </Button>
            <Button
              variant="destructive"
              onClick={() => handleDelete(deleteConfirmId)}
              disabled={deleteSubject.isPending}
            >
              {deleteSubject.isPending ? 'Menghapus...' : 'Hapus'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
