<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;

/**
 * BaseController menyediakan method helper untuk format response API standar.
 *
 * Semua API controller mewarisi class ini untuk memastikan konsistensi
 * format response JSON di seluruh aplikasi.
 */
class BaseController extends Controller
{
    /**
     * Mengembalikan response sukses dengan format standar.
     *
     * @param mixed $data Data yang akan dikembalikan dalam response
     * @param string $message Pesan sukses
     * @param int $code HTTP status code
     */
    public function sendResponse(mixed $data, string $message = 'Berhasil', int $code = 200): JsonResponse
    {
        return response()->json([
            'success' => true,
            'message' => $message,
            'data'    => $data,
        ], $code);
    }

    /**
     * Mengembalikan response error dengan format standar.
     *
     * @param string $message Pesan error
     * @param mixed $errors Detail error validasi
     * @param int $code HTTP status code
     */
    public function sendError(string $message, mixed $errors = [], int $code = 422): JsonResponse
    {
        $response = [
            'success' => false,
            'message' => $message,
            'data'    => null,
        ];

        if (!empty($errors)) {
            $response['errors'] = $errors;
        }

        return response()->json($response, $code);
    }
}
