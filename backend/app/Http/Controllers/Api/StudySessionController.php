<?php

namespace App\Http\Controllers\Api;

use App\Models\StudySession;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

/**
 * StudySessionController menangani operasi CRUD untuk sesi belajar.
 *
 * Menyediakan fitur untuk menambah, membaca, memperbarui, dan menghapus
 * sesi belajar. Mendukung filter berdasarkan tanggal dan mata pelajaran.
 * Semua endpoint dilindungi oleh middleware autentikasi.
 */
class StudySessionController extends BaseController
{
    /**
     * Mendapatkan semua sesi belajar milik pengguna yang sedang login.
     *
     * Mendukung filter opsional berdasarkan rentang tanggal dan mata pelajaran.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function index(Request $request): JsonResponse
    {
        $query = $request->user()
            ->studySessions()
            ->with('subject')
            ->orderBy('session_date', 'desc');

        // Filter berdasarkan tanggal mulai
        if ($request->has('date_from') && $request->date_from) {
            $query->where('session_date', '>=', $request->date_from);
        }

        // Filter berdasarkan tanggal akhir
        if ($request->has('date_to') && $request->date_to) {
            $query->where('session_date', '<=', $request->date_to);
        }

        // Filter berdasarkan mata pelajaran
        if ($request->has('subject_id') && $request->subject_id) {
            $query->where('subject_id', $request->subject_id);
        }

        $sessions = $query->get();

        return $this->sendResponse($sessions, 'Daftar sesi belajar berhasil diambil.');
    }

    /**
     * Membuat sesi belajar baru untuk pengguna yang sedang login.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'subject_id'       => 'required|integer|exists:subjects,id',
            'topic'            => 'required|string|max:255',
            'session_date'     => 'required|date',
            'duration_minutes' => 'required|integer|min:1|max:1440',
            'notes'            => 'nullable|string|max:1000',
        ], [
            'subject_id.required'       => 'Mata pelajaran wajib dipilih.',
            'subject_id.exists'         => 'Mata pelajaran tidak ditemukan.',
            'topic.required'            => 'Topik pembahasan wajib diisi.',
            'session_date.required'     => 'Tanggal sesi wajib diisi.',
            'session_date.date'         => 'Format tanggal tidak valid.',
            'duration_minutes.required' => 'Durasi wajib diisi.',
            'duration_minutes.min'      => 'Durasi minimal 1 menit.',
            'duration_minutes.max'      => 'Durasi maksimal 1440 menit (24 jam).',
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

        $session = $request->user()->studySessions()->create($request->only([
            'subject_id',
            'topic',
            'session_date',
            'duration_minutes',
            'notes',
        ]));

        $session->load('subject');

        return $this->sendResponse($session, 'Sesi belajar berhasil dibuat.', 201);
    }

    /**
     * Mendapatkan detail satu sesi belajar berdasarkan ID.
     *
     * @param Request $request
     * @param int $id ID sesi belajar
     * @return JsonResponse
     */
    public function show(Request $request, int $id): JsonResponse
    {
        $session = $request->user()->studySessions()->with('subject')->find($id);

        if (!$session) {
            return $this->sendError('Sesi belajar tidak ditemukan.', [], 404);
        }

        return $this->sendResponse($session, 'Detail sesi belajar berhasil diambil.');
    }

    /**
     * Memperbarui data sesi belajar yang sudah ada.
     *
     * @param Request $request
     * @param int $id ID sesi belajar
     * @return JsonResponse
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $session = $request->user()->studySessions()->find($id);

        if (!$session) {
            return $this->sendError('Sesi belajar tidak ditemukan.', [], 404);
        }

        $validator = Validator::make($request->all(), [
            'subject_id'       => 'required|integer|exists:subjects,id',
            'topic'            => 'required|string|max:255',
            'session_date'     => 'required|date',
            'duration_minutes' => 'required|integer|min:1|max:1440',
            'notes'            => 'nullable|string|max:1000',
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

        $session->update($request->only([
            'subject_id',
            'topic',
            'session_date',
            'duration_minutes',
            'notes',
        ]));

        $session->load('subject');

        return $this->sendResponse($session, 'Sesi belajar berhasil diperbarui.');
    }

    /**
     * Menghapus sesi belajar.
     *
     * @param Request $request
     * @param int $id ID sesi belajar
     * @return JsonResponse
     */
    public function destroy(Request $request, int $id): JsonResponse
    {
        $session = $request->user()->studySessions()->find($id);

        if (!$session) {
            return $this->sendError('Sesi belajar tidak ditemukan.', [], 404);
        }

        $session->delete();

        return $this->sendResponse([], 'Sesi belajar berhasil dihapus.');
    }
}
