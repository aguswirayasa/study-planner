<?php

namespace App\Http\Controllers\Api;

use App\Models\Subject;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

/**
 * SubjectController menangani operasi CRUD untuk mata pelajaran.
 *
 * Semua endpoint dilindungi oleh middleware autentikasi Sanctum.
 * Pengguna hanya dapat mengakses mata pelajaran miliknya sendiri.
 */
class SubjectController extends BaseController
{
    /**
     * Mendapatkan semua mata pelajaran milik pengguna yang sedang login.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function index(Request $request): JsonResponse
    {
        $subjects = $request->user()->subjects()->orderBy('name')->get();

        return $this->sendResponse($subjects, 'Daftar mata pelajaran berhasil diambil.');
    }

    /**
     * Membuat mata pelajaran baru untuk pengguna yang sedang login.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'name'  => 'required|string|max:255',
            'color' => 'required|string|regex:/^#[0-9A-Fa-f]{6}$/',
        ], [
            'name.required'   => 'Nama mata pelajaran wajib diisi.',
            'color.required'  => 'Warna label wajib dipilih.',
            'color.regex'     => 'Format warna tidak valid (gunakan format hex, contoh: #3B82F6).',
        ]);

        if ($validator->fails()) {
            return $this->sendError('Validasi gagal.', $validator->errors(), 422);
        }

        $subject = $request->user()->subjects()->create([
            'name'  => $request->name,
            'color' => $request->color,
        ]);

        return $this->sendResponse($subject, 'Mata pelajaran berhasil dibuat.', 201);
    }

    /**
     * Memperbarui data mata pelajaran yang sudah ada.
     *
     * Memastikan pengguna hanya dapat mengubah mata pelajaran miliknya sendiri.
     *
     * @param Request $request
     * @param int $id ID mata pelajaran
     * @return JsonResponse
     */
    public function update(Request $request, int $id): JsonResponse
    {
        /** @var Subject|null $subject */
        $subject = $request->user()->subjects()->find($id);

        if (!$subject) {
            return $this->sendError('Mata pelajaran tidak ditemukan.', [], 404);
        }

        $validator = Validator::make($request->all(), [
            'name'  => 'required|string|max:255',
            'color' => 'required|string|regex:/^#[0-9A-Fa-f]{6}$/',
        ], [
            'name.required'   => 'Nama mata pelajaran wajib diisi.',
            'color.required'  => 'Warna label wajib dipilih.',
            'color.regex'     => 'Format warna tidak valid.',
        ]);

        if ($validator->fails()) {
            return $this->sendError('Validasi gagal.', $validator->errors(), 422);
        }

        $subject->update([
            'name'  => $request->name,
            'color' => $request->color,
        ]);

        return $this->sendResponse($subject, 'Mata pelajaran berhasil diperbarui.');
    }

    /**
     * Menghapus mata pelajaran beserta semua sesi belajar dan tugas terkait.
     *
     * @param Request $request
     * @param int $id ID mata pelajaran
     * @return JsonResponse
     */
    public function destroy(Request $request, int $id): JsonResponse
    {
        /** @var Subject|null $subject */
        $subject = $request->user()->subjects()->find($id);

        if (!$subject) {
            return $this->sendError('Mata pelajaran tidak ditemukan.', [], 404);
        }

        $subject->delete();

        return $this->sendResponse([], 'Mata pelajaran berhasil dihapus.');
    }
}
