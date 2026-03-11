/**
 * Halaman Sesi Belajar aplikasi Study Planner.
 *
 * Menampilkan daftar sesi belajar dalam tabel dengan fitur filter
 * berdasarkan tanggal dan mata pelajaran, serta operasi CRUD lengkap.
 *
 * @module pages/StudySessionsPage
 */
import { useState, useCallback } from 'react'
import {
  useStudySessions,
  useCreateStudySession,
  useUpdateStudySession,
  useDeleteStudySession,
} from '@/hooks/useStudySessions'
import { useSubjects } from '@/hooks/useSubjects'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, Textarea } from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Plus, Pencil, Trash2, Timer, Filter } from 'lucide-react'
import { formatDate, formatDuration } from '@/lib/utils'

/** State awal form sesi belajar */
const INITIAL_FORM = {
  subject_id: '',
  topic: '',
  session_date: new Date().toISOString().split('T')[0],
  duration_minutes: 60,
  notes: '',
}

/**
 * Komponen StudySessionsPage untuk mengelola sesi belajar.
 *
 * Menerapkan pengulangan (map) untuk rendering tabel sesi belajar.
 * Mendukung filter berdasarkan rentang tanggal dan mata pelajaran.
 */
export default function StudySessionsPage() {
  const [filters, setFilters] = useState({})
  const [activeFilters, setActiveFilters] = useState({})
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingSession, setEditingSession] = useState(null)
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [formErrors, setFormErrors] = useState({})
  const [deleteConfirmId, setDeleteConfirmId] = useState(null)

  const { data: sessions, isLoading } = useStudySessions(activeFilters)
  const { data: subjects } = useSubjects()
  const createSession = useCreateStudySession()
  const updateSession = useUpdateStudySession()
  const deleteSession = useDeleteStudySession()

  /**
   * Membuka dialog tambah sesi belajar baru.
   */
  function openAddDialog() {
    setEditingSession(null)
    setFormData(INITIAL_FORM)
    setFormErrors({})
    setDialogOpen(true)
  }

  /**
   * Membuka dialog edit sesi belajar.
   *
   * @param {object} session - Data sesi yang akan diedit
   */
  function openEditDialog(session) {
    setEditingSession(session)
    setFormData({
      subject_id: String(session.subject_id),
      topic: session.topic,
      session_date: session.session_date,
      duration_minutes: session.duration_minutes,
      notes: session.notes || '',
    })
    setFormErrors({})
    setDialogOpen(true)
  }

  /**
   * Menutup dialog dan mereset state.
   */
  function closeDialog() {
    setDialogOpen(false)
    setEditingSession(null)
    setFormErrors({})
  }

  /**
   * Validasi form sesi belajar.
   *
   * @returns {boolean} True jika semua field valid
   */
  function validate() {
    const errors = {}
    if (!formData.subject_id) errors.subject_id = 'Mata pelajaran wajib dipilih.'
    if (!formData.topic.trim()) errors.topic = 'Topik pembahasan wajib diisi.'
    if (!formData.session_date) errors.session_date = 'Tanggal wajib diisi.'
    if (!formData.duration_minutes || formData.duration_minutes < 1)
      errors.duration_minutes = 'Durasi minimal 1 menit.'
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  /**
   * Menangani submit form sesi belajar.
   *
   * Percabangan: mode edit vs. mode tambah.
   */
  async function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return

    const payload = {
      ...formData,
      subject_id: Number(formData.subject_id),
      duration_minutes: Number(formData.duration_minutes),
    }

    if (editingSession) {
      await updateSession.mutateAsync({ id: editingSession.id, data: payload })
    } else {
      await createSession.mutateAsync(payload)
    }
    closeDialog()
  }

  /**
   * Menerapkan filter pencarian.
   */
  function applyFilters() {
    setActiveFilters({ ...filters })
  }

  /**
   * Mereset semua filter.
   */
  function resetFilters() {
    setFilters({})
    setActiveFilters({})
  }

  const isSubmitting = createSession.isPending || updateSession.isPending

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Sesi Belajar</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Catat dan pantau sesi belajar Anda
          </p>
        </div>
        <Button onClick={openAddDialog}>
          <Plus className="h-4 w-4" />
          Tambah Sesi
        </Button>
      </div>

      {/* Panel Filter */}
      <Card>
        <CardContent className="pt-4 pb-4">
          <div className="flex flex-wrap items-end gap-3">
            <div className="space-y-1">
              <Label className="text-xs">Dari Tanggal</Label>
              <Input
                type="date"
                value={filters.date_from || ''}
                onChange={(e) => setFilters((p) => ({ ...p, date_from: e.target.value }))}
                className="w-40 text-sm"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Sampai Tanggal</Label>
              <Input
                type="date"
                value={filters.date_to || ''}
                onChange={(e) => setFilters((p) => ({ ...p, date_to: e.target.value }))}
                className="w-40 text-sm"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Mata Pelajaran</Label>
              <Select
                value={filters.subject_id || ''}
                onChange={(e) => setFilters((p) => ({ ...p, subject_id: e.target.value }))}
                className="w-44 text-sm"
              >
                <option value="">Semua Mata Pelajaran</option>
                {(subjects || []).map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </Select>
            </div>
            <Button size="sm" onClick={applyFilters}>
              <Filter className="h-3.5 w-3.5" />
              Terapkan Filter
            </Button>
            <Button size="sm" variant="outline" onClick={resetFilters}>
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tabel Sesi Belajar */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Sesi Belajar</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          {isLoading ? (
            <div className="py-8 text-center text-sm text-slate-400">Memuat data...</div>
          ) : !sessions?.length ? (
            <div className="py-12 text-center text-slate-400">
              <Timer className="h-12 w-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm font-medium">Belum ada sesi belajar</p>
              <p className="text-xs mt-1">Klik tombol Tambah untuk mencatat sesi belajar pertama Anda</p>
            </div>
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Mata Pelajaran</TableHead>
                    <TableHead>Topik</TableHead>
                    <TableHead>Tanggal</TableHead>
                    <TableHead>Durasi</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {/* Pengulangan: iterasi array sessions */}
                  {sessions.map((session) => (
                    <TableRow key={session.id}>
                      <TableCell>
                        <Badge
                          style={{
                            backgroundColor: (session.subject?.color || '#3B82F6') + '20',
                            color: session.subject?.color || '#3B82F6',
                          }}
                        >
                          {session.subject?.name || '-'}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">{session.topic}</TableCell>
                      <TableCell>{formatDate(session.session_date)}</TableCell>
                      <TableCell>{formatDuration(session.duration_minutes)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => openEditDialog(session)}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(session.id)}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="mt-3 text-xs text-slate-400 text-right">
                Menampilkan {sessions.length} sesi belajar
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Dialog Tambah/Edit Sesi Belajar */}
      <Dialog open={dialogOpen} onClose={closeDialog}>
        <DialogContent>
          <DialogHeader onClose={closeDialog}>
            <DialogTitle>
              {editingSession ? 'Edit Sesi Belajar' : 'Tambah Sesi Belajar'}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              {/* Field Mata Pelajaran */}
              <div className="space-y-1.5">
                <Label>Pilih Mata Pelajaran</Label>
                <Select
                  value={formData.subject_id}
                  onChange={(e) => setFormData((p) => ({ ...p, subject_id: e.target.value }))}
                  className={formErrors.subject_id ? 'border-red-300' : ''}
                >
                  <option value="">-- Pilih Mata Pelajaran --</option>
                  {(subjects || []).map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </Select>
                {formErrors.subject_id && (
                  <p className="text-xs text-red-500">{formErrors.subject_id}</p>
                )}
              </div>

              {/* Field Topik */}
              <div className="space-y-1.5">
                <Label>Topik Pembahasan</Label>
                <Input
                  placeholder="Contoh: Persamaan Kuadrat"
                  value={formData.topic}
                  onChange={(e) => setFormData((p) => ({ ...p, topic: e.target.value }))}
                  className={formErrors.topic ? 'border-red-300' : ''}
                />
                {formErrors.topic && (
                  <p className="text-xs text-red-500">{formErrors.topic}</p>
                )}
              </div>

              {/* Field Tanggal dan Durasi (2 kolom) */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Tanggal</Label>
                  <Input
                    type="date"
                    value={formData.session_date}
                    onChange={(e) => setFormData((p) => ({ ...p, session_date: e.target.value }))}
                    className={formErrors.session_date ? 'border-red-300' : ''}
                  />
                  {formErrors.session_date && (
                    <p className="text-xs text-red-500">{formErrors.session_date}</p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label>Durasi (Menit)</Label>
                  <Input
                    type="number"
                    min={1}
                    max={1440}
                    placeholder="60"
                    value={formData.duration_minutes}
                    onChange={(e) => setFormData((p) => ({ ...p, duration_minutes: e.target.value }))}
                    className={formErrors.duration_minutes ? 'border-red-300' : ''}
                  />
                  {formErrors.duration_minutes && (
                    <p className="text-xs text-red-500">{formErrors.duration_minutes}</p>
                  )}
                </div>
              </div>

              {/* Field Catatan */}
              <div className="space-y-1.5">
                <Label>Catatan (Opsional)</Label>
                <Textarea
                  placeholder="Tambahkan catatan sesi belajar..."
                  value={formData.notes}
                  onChange={(e) => setFormData((p) => ({ ...p, notes: e.target.value }))}
                  rows={3}
                />
              </div>

              {/* Tips belajar */}
              <div className="rounded-lg bg-blue-50 border border-blue-100 px-3 py-2">
                <p className="text-xs text-blue-600">
                  💡 Sesi belajar 45–60 menit paling efektif untuk menjaga konsentrasi.
                </p>
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={closeDialog}>
                Batal
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Menyimpan...' : editingSession ? 'Simpan Perubahan' : 'Simpan Sesi'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Dialog Konfirmasi Hapus */}
      <Dialog open={!!deleteConfirmId} onClose={() => setDeleteConfirmId(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader onClose={() => setDeleteConfirmId(null)}>
            <DialogTitle>Hapus Sesi Belajar</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-slate-600">
            Apakah Anda yakin ingin menghapus sesi belajar ini?
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirmId(null)}>
              Batal
            </Button>
            <Button
              variant="destructive"
              onClick={async () => {
                await deleteSession.mutateAsync(deleteConfirmId)
                setDeleteConfirmId(null)
              }}
              disabled={deleteSession.isPending}
            >
              {deleteSession.isPending ? 'Menghapus...' : 'Hapus'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
