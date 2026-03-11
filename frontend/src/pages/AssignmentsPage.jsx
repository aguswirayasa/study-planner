/**
 * Halaman Tugas aplikasi Study Planner.
 *
 * Menampilkan daftar tugas dalam tabel dengan fitur tambah, edit, hapus,
 * dan toggle status selesai. Dilengkapi dengan stat cards ringkasan tugas.
 *
 * @module pages/AssignmentsPage
 */
import { useState } from 'react'
import {
  useAssignments,
  useCreateAssignment,
  useUpdateAssignment,
  useToggleAssignment,
  useDeleteAssignment,
} from '@/hooks/useAssignments'
import { useSubjects } from '@/hooks/useSubjects'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, Textarea } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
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
import { Plus, Pencil, Trash2, ClipboardList, Check } from 'lucide-react'
import {
  formatDate,
  getPriorityColor,
  getPriorityLabel,
  getStatusColor,
  getStatusLabel,
  getDaysUntilDue,
} from '@/lib/utils'

/** State awal form tugas */
const INITIAL_FORM = {
  subject_id: '',
  title: '',
  description: '',
  due_date: '',
  priority: 'medium',
}

/**
 * Komponen AssignmentsPage untuk mengelola tugas.
 *
 * Menerapkan array untuk menyimpan dan menampilkan daftar tugas.
 * Mendukung filter berdasarkan status (semua/pending/selesai).
 */
export default function AssignmentsPage() {
  const { data: assignments, isLoading } = useAssignments()
  const { data: subjects } = useSubjects()
  const createAssignment = useCreateAssignment()
  const updateAssignment = useUpdateAssignment()
  const toggleAssignment = useToggleAssignment()
  const deleteAssignment = useDeleteAssignment()

  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingAssignment, setEditingAssignment] = useState(null)
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [formErrors, setFormErrors] = useState({})
  const [deleteConfirmId, setDeleteConfirmId] = useState(null)
  const [activeFilter, setActiveFilter] = useState('all') // 'all' | 'pending' | 'completed'

  /**
   * Memfilter tugas berdasarkan status aktif menggunakan kondisi percabangan.
   *
   * @returns {Array} Array tugas yang sudah difilter
   */
  function getFilteredAssignments() {
    if (!assignments) return []
    if (activeFilter === 'pending') return assignments.filter((a) => a.status === 'pending')
    if (activeFilter === 'completed') return assignments.filter((a) => a.status === 'completed')
    return assignments
  }

  const filteredAssignments = getFilteredAssignments()

  /** Hitung stat menggunakan reduce pada array assignments */
  const pendingCount = assignments?.filter((a) => a.status === 'pending').length ?? 0
  const completedCount = assignments?.filter((a) => a.status === 'completed').length ?? 0
  const urgentCount = assignments?.filter(
    (a) => a.status === 'pending' && a.priority === 'high'
  ).length ?? 0

  function openAddDialog() {
    setEditingAssignment(null)
    setFormData(INITIAL_FORM)
    setFormErrors({})
    setDialogOpen(true)
  }

  function openEditDialog(assignment) {
    setEditingAssignment(assignment)
    setFormData({
      subject_id: String(assignment.subject_id),
      title: assignment.title,
      description: assignment.description || '',
      due_date: assignment.due_date,
      priority: assignment.priority,
    })
    setFormErrors({})
    setDialogOpen(true)
  }

  function closeDialog() {
    setDialogOpen(false)
    setEditingAssignment(null)
    setFormErrors({})
  }

  function validate() {
    const errors = {}
    if (!formData.subject_id) errors.subject_id = 'Mata pelajaran wajib dipilih.'
    if (!formData.title.trim()) errors.title = 'Judul tugas wajib diisi.'
    if (!formData.due_date) errors.due_date = 'Tanggal deadline wajib diisi.'
    if (!formData.priority) errors.priority = 'Prioritas wajib dipilih.'
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return

    const payload = { ...formData, subject_id: Number(formData.subject_id) }

    if (editingAssignment) {
      await updateAssignment.mutateAsync({ id: editingAssignment.id, data: payload })
    } else {
      await createAssignment.mutateAsync(payload)
    }
    closeDialog()
  }

  /**
   * Toggle status tugas antara pending dan completed.
   *
   * @param {object} assignment - Tugas yang akan di-toggle
   */
  async function handleToggleStatus(assignment) {
    const newStatus = assignment.status === 'pending' ? 'completed' : 'pending'
    await toggleAssignment.mutateAsync({ id: assignment.id, status: newStatus })
  }

  const isSubmitting = createAssignment.isPending || updateAssignment.isPending

  /** Array filter tabs yang diiterasi */
  const filterTabs = [
    { key: 'all', label: `Semua (${assignments?.length ?? 0})` },
    { key: 'pending', label: `Menunggu (${pendingCount})` },
    { key: 'completed', label: `Selesai (${completedCount})` },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Tugas</h2>
          <p className="text-sm text-slate-500 mt-0.5">Kelola dan pantau tugas Anda</p>
        </div>
        <Button onClick={openAddDialog}>
          <Plus className="h-4 w-4" />
          Tambah Tugas
        </Button>
      </div>

      {/* Stat Cards - menggunakan array untuk rendering */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Tugas', value: assignments?.length ?? 0, color: 'text-slate-900' },
          { label: 'Menunggu', value: pendingCount, color: 'text-orange-600' },
          { label: 'Mendesak', value: urgentCount, color: 'text-red-600' },
          { label: 'Selesai', value: completedCount, color: 'text-green-600' },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="pt-4 pb-4">
              <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
              <p className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabel Tugas */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Daftar Tugas</CardTitle>
            {/* Filter tabs */}
            <div className="flex gap-1">
              {filterTabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                    activeFilter === tab.key
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          {isLoading ? (
            <div className="py-8 text-center text-sm text-slate-400">Memuat data...</div>
          ) : !filteredAssignments.length ? (
            <div className="py-12 text-center text-slate-400">
              <ClipboardList className="h-12 w-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm font-medium">Tidak ada tugas ditemukan</p>
            </div>
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-8"></TableHead>
                    <TableHead>Judul</TableHead>
                    <TableHead>Mata Pelajaran</TableHead>
                    <TableHead>Deadline</TableHead>
                    <TableHead>Prioritas</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {/* Pengulangan: iterasi array filteredAssignments */}
                  {filteredAssignments.map((assignment) => {
                    const daysLeft = getDaysUntilDue(assignment.due_date)
                    const isOverdue = daysLeft < 0 && assignment.status === 'pending'
                    return (
                      <TableRow
                        key={assignment.id}
                        className={assignment.status === 'completed' ? 'opacity-60' : ''}
                      >
                        {/* Tombol toggle status */}
                        <TableCell>
                          <button
                            onClick={() => handleToggleStatus(assignment)}
                            disabled={toggleAssignment.isPending}
                            className={`h-5 w-5 rounded border-2 flex items-center justify-center transition-colors ${
                              assignment.status === 'completed'
                                ? 'bg-green-500 border-green-500 text-white'
                                : 'border-slate-300 hover:border-green-400'
                            }`}
                          >
                            {assignment.status === 'completed' && (
                              <Check className="h-3 w-3" />
                            )}
                          </button>
                        </TableCell>
                        <TableCell>
                          <span className={assignment.status === 'completed' ? 'line-through text-slate-400' : 'font-medium'}>
                            {assignment.title}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Badge
                            style={{
                              backgroundColor: (assignment.subject?.color || '#3B82F6') + '20',
                              color: assignment.subject?.color || '#3B82F6',
                            }}
                          >
                            {assignment.subject?.name || '-'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="text-sm">{formatDate(assignment.due_date)}</p>
                            {assignment.status === 'pending' && (
                              <p className={`text-xs ${isOverdue ? 'text-red-500' : daysLeft <= 2 ? 'text-orange-500' : 'text-slate-400'}`}>
                                {isOverdue ? 'Terlambat' : daysLeft === 0 ? 'Hari ini' : `${daysLeft} hari lagi`}
                              </p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getPriorityColor(assignment.priority)}>
                            {getPriorityLabel(assignment.priority)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(assignment.status)}>
                            {getStatusLabel(assignment.status)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => openEditDialog(assignment)}
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => setDeleteConfirmId(assignment.id)}
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
              <div className="mt-3 text-xs text-slate-400 text-right">
                Menampilkan {filteredAssignments.length} dari {assignments?.length ?? 0} tugas
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Dialog Tambah/Edit Tugas */}
      <Dialog open={dialogOpen} onClose={closeDialog}>
        <DialogContent>
          <DialogHeader onClose={closeDialog}>
            <DialogTitle>
              {editingAssignment ? 'Edit Tugas' : 'Tambah Tugas Baru'}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              {/* Judul Tugas */}
              <div className="space-y-1.5">
                <Label>Judul Tugas</Label>
                <Input
                  placeholder="Contoh: Laporan Praktikum Fisika"
                  value={formData.title}
                  onChange={(e) => setFormData((p) => ({ ...p, title: e.target.value }))}
                  className={formErrors.title ? 'border-red-300' : ''}
                />
                {formErrors.title && <p className="text-xs text-red-500">{formErrors.title}</p>}
              </div>

              {/* Mata Pelajaran */}
              <div className="space-y-1.5">
                <Label>Mata Pelajaran</Label>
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
                {formErrors.subject_id && <p className="text-xs text-red-500">{formErrors.subject_id}</p>}
              </div>

              {/* Deadline dan Prioritas */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Tenggat Waktu</Label>
                  <Input
                    type="date"
                    value={formData.due_date}
                    onChange={(e) => setFormData((p) => ({ ...p, due_date: e.target.value }))}
                    className={formErrors.due_date ? 'border-red-300' : ''}
                  />
                  {formErrors.due_date && <p className="text-xs text-red-500">{formErrors.due_date}</p>}
                </div>
                <div className="space-y-1.5">
                  <Label>Prioritas</Label>
                  <Select
                    value={formData.priority}
                    onChange={(e) => setFormData((p) => ({ ...p, priority: e.target.value }))}
                  >
                    <option value="low">Rendah</option>
                    <option value="medium">Sedang</option>
                    <option value="high">Tinggi</option>
                  </Select>
                </div>
              </div>

              {/* Deskripsi */}
              <div className="space-y-1.5">
                <Label>Deskripsi (Opsional)</Label>
                <Textarea
                  placeholder="Tambahkan deskripsi tugas..."
                  value={formData.description}
                  onChange={(e) => setFormData((p) => ({ ...p, description: e.target.value }))}
                  rows={3}
                />
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={closeDialog}>
                Batal
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Menyimpan...' : editingAssignment ? 'Simpan Perubahan' : 'Tambah Tugas'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Dialog Konfirmasi Hapus */}
      <Dialog open={!!deleteConfirmId} onClose={() => setDeleteConfirmId(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader onClose={() => setDeleteConfirmId(null)}>
            <DialogTitle>Hapus Tugas</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-slate-600">
            Apakah Anda yakin ingin menghapus tugas ini?
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirmId(null)}>
              Batal
            </Button>
            <Button
              variant="destructive"
              onClick={async () => {
                await deleteAssignment.mutateAsync(deleteConfirmId)
                setDeleteConfirmId(null)
              }}
              disabled={deleteAssignment.isPending}
            >
              {deleteAssignment.isPending ? 'Menghapus...' : 'Hapus'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
