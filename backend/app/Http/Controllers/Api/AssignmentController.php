<?php

namespace App\Http\Controllers\Api;

use App\Models\Assignment;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

/**
 * AssignmentController menangani operasi CRUD untuk tugas.
 *
 * Menyediakan endpoint untuk membuat, melihat, memperbarui (termasuk status),
 * dan menghapus tugas. Semua endpoint dilindungi oleh middleware autentikasi.
 */
class AssignmentController extends BaseController
{
    /**
     * Array prioritas yang valid beserta urutannya untuk sorting.
     *
     * @var array<string, int>
     */
    private array $priorityOrder = [
        Assignment::PRIORITY_HIGH   => 1,
        Assignment::PRIORITY_MEDIUM => 2,
        Assignment::PRIORITY_LOW    => 3,
    ];

    /**
     * Mendapatkan semua tugas milik pengguna yang sedang login.
     *
     * Tugas diurutkan berdasarkan status (pending dulu), lalu prioritas,
     * kemudian tanggal deadline terdekat.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function index(Request $request): JsonResponse
    {
        $assignments = $request->user()
            ->assignments()
            ->with('subject')
            ->orderByRaw("FIELD(status, 'pending', 'completed')")
            ->orderByRaw("FIELD(priority, 'high', 'medium', 'low')")
            ->orderBy('due_date')
            ->get();

        return $this->sendResponse($assignments, 'Daftar tugas berhasil diambil.');
    }

    /**
     * Membuat tugas baru untuk pengguna yang sedang login.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'subject_id'  => 'required|integer|exists:subjects,id',
            'title'       => 'required|string|max:255',
            'description' => 'nullable|string|max:1000',
            'due_date'    => 'required|date',
            'priority'    => 'required|in:low,medium,high',
        ], [
            'subject_id.required' => 'Mata pelajaran wajib dipilih.',
            'subject_id.exists'   => 'Mata pelajaran tidak ditemukan.',
            'title.required'      => 'Judul tugas wajib diisi.',
            'due_date.required'   => 'Tanggal deadline wajib diisi.',
            'due_date.date'       => 'Format tanggal tidak valid.',
            'priority.required'   => 'Prioritas wajib dipilih.',
            'priority.in'         => 'Prioritas harus salah satu dari: rendah, sedang, tinggi.',
        ]);

        if ($validator->fails()) {
            return $this->sendError('Validasi gagal.', $validator->errors(), 422);
        }

        // Pastikan subject_id milik pengguna yang sedang login
        $subjectBelongsToUser = $request->user()
            ->subjects()
            ->where('id', $request->subject_id)
            ->exists();

        if (!$subjectBelongsToUser) {
            return $this->sendError('Mata pelajaran tidak ditemukan.', [], 404);
        }

        $assignment = $request->user()->assignments()->create([
            'subject_id'  => $request->subject_id,
            'title'       => $request->title,
            'description' => $request->description,
            'due_date'    => $request->due_date,
            'priority'    => $request->priority,
            'status'      => Assignment::STATUS_PENDING,
        ]);

        $assignment->load('subject');

        return $this->sendResponse($assignment, 'Tugas berhasil dibuat.', 201);
    }

    /**
     * Memperbarui data tugas yang sudah ada.
     *
     * @param Request $request
     * @param int $id ID tugas
     * @return JsonResponse
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $assignment = $request->user()->assignments()->find($id);

        if (!$assignment) {
            return $this->sendError('Tugas tidak ditemukan.', [], 404);
        }

        $validator = Validator::make($request->all(), [
            'subject_id'  => 'sometimes|required|integer|exists:subjects,id',
            'title'       => 'sometimes|required|string|max:255',
            'description' => 'nullable|string|max:1000',
            'due_date'    => 'sometimes|required|date',
            'priority'    => 'sometimes|required|in:low,medium,high',
            'status'      => 'sometimes|required|in:pending,completed',
        ]);

        if ($validator->fails()) {
            return $this->sendError('Validasi gagal.', $validator->errors(), 422);
        }

        // Jika mengubah subject_id, pastikan subject milik pengguna yang sedang login
        if ($request->has('subject_id')) {
            $subjectBelongsToUser = $request->user()
                ->subjects()
                ->where('id', $request->subject_id)
                ->exists();

            if (!$subjectBelongsToUser) {
                return $this->sendError('Mata pelajaran tidak ditemukan.', [], 404);
            }
        }

        $assignment->update($request->only([
            'subject_id',
            'title',
            'description',
            'due_date',
            'priority',
            'status',
        ]));

        $assignment->load('subject');

        return $this->sendResponse($assignment, 'Tugas berhasil diperbarui.');
    }

    /**
     * Menghapus tugas.
     *
     * @param Request $request
     * @param int $id ID tugas
     * @return JsonResponse
     */
    public function destroy(Request $request, int $id): JsonResponse
    {
        $assignment = $request->user()->assignments()->find($id);

        if (!$assignment) {
            return $this->sendError('Tugas tidak ditemukan.', [], 404);
        }

        $assignment->delete();

        return $this->sendResponse([], 'Tugas berhasil dihapus.');
    }
}
