<?php

namespace App\Http\Controllers\Api;

use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

/**
 * AuthController menangani semua proses autentikasi pengguna.
 *
 * Menyediakan endpoint untuk registrasi, login, logout, dan mendapatkan
 * informasi pengguna yang sedang login. Menggunakan Laravel Sanctum
 * untuk menghasilkan dan mengelola API token.
 */
class AuthController extends BaseController
{
    /**
     * Mendaftarkan pengguna baru ke dalam sistem.
     *
     * Validasi input, membuat akun baru, dan mengembalikan token API
     * untuk autentikasi selanjutnya.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function register(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'name'                  => 'required|string|max:255',
            'email'                 => 'required|string|email|max:255|unique:users',
            'password'              => 'required|string|min:8|confirmed',
            'password_confirmation' => 'required',
        ], [
            'name.required'      => 'Nama wajib diisi.',
            'email.required'     => 'Email wajib diisi.',
            'email.email'        => 'Format email tidak valid.',
            'email.unique'       => 'Email sudah terdaftar.',
            'password.required'  => 'Password wajib diisi.',
            'password.min'       => 'Password minimal 8 karakter.',
            'password.confirmed' => 'Konfirmasi password tidak cocok.',
        ]);

        if ($validator->fails()) {
            return $this->sendError('Validasi gagal.', $validator->errors(), 422);
        }

        /** @var User $user */
        $user = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => $request->password, // Akan di-hash otomatis oleh cast 'hashed'
        ]);

        $token = $user->createToken('study-planner-token')->plainTextToken;

        return $this->sendResponse([
            'user'  => $user,
            'token' => $token,
        ], 'Registrasi berhasil.', 201);
    }

    /**
     * Melakukan login pengguna dengan email dan password.
     *
     * Memvalidasi kredensial dan mengembalikan token API jika berhasil.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function login(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'email'    => 'required|string|email',
            'password' => 'required|string',
        ], [
            'email.required'    => 'Email wajib diisi.',
            'email.email'       => 'Format email tidak valid.',
            'password.required' => 'Password wajib diisi.',
        ]);

        if ($validator->fails()) {
            return $this->sendError('Validasi gagal.', $validator->errors(), 422);
        }

        if (!Auth::attempt($request->only('email', 'password'))) {
            return $this->sendError('Email atau password salah.', [], 401);
        }

        /** @var User $user */
        $user  = Auth::user();
        $token = $user->createToken('study-planner-token')->plainTextToken;

        return $this->sendResponse([
            'user'  => $user,
            'token' => $token,
        ], 'Login berhasil.');
    }

    /**
     * Melakukan logout pengguna dengan menghapus token aktif.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();

        return $this->sendResponse([], 'Logout berhasil.');
    }

    /**
     * Mendapatkan data profil pengguna yang sedang login.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function user(Request $request): JsonResponse
    {
        return $this->sendResponse($request->user(), 'Data pengguna berhasil diambil.');
    }
}
