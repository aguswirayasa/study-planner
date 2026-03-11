<?php

use App\Http\Controllers\Api\AssignmentController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ProgressController;
use App\Http\Controllers\Api\StudySessionController;
use App\Http\Controllers\Api\SubjectController;
use Illuminate\Support\Facades\Route;

/*
 * API Routes untuk aplikasi Study Planner.
 *
 * Semua route dalam group 'auth:sanctum' memerlukan token autentikasi
 * yang valid. Route autentikasi (register, login) bersifat publik.
 *
 * Prefix: /api
 */

//
// Route Autentikasi (Publik)
//

/** Registrasi pengguna baru */
Route::post('/register', [AuthController::class, 'register']);

/** Login dengan email dan password */
Route::post('/login', [AuthController::class, 'login']);

//
// Route yang Memerlukan Autentikasi
//

Route::middleware('auth:sanctum')->group(function (): void {

    /** Logout dan hapus token aktif */
    Route::post('/logout', [AuthController::class, 'logout']);

    /** Mendapatkan data profil pengguna yang sedang login */
    Route::get('/user', [AuthController::class, 'user']);

    //
    // Mata Pelajaran (Subjects)
    //

    /** Daftar semua mata pelajaran */
    Route::get('/subjects', [SubjectController::class, 'index']);

    /** Buat mata pelajaran baru */
    Route::post('/subjects', [SubjectController::class, 'store']);

    /** Perbarui mata pelajaran */
    Route::put('/subjects/{id}', [SubjectController::class, 'update']);

    /** Hapus mata pelajaran */
    Route::delete('/subjects/{id}', [SubjectController::class, 'destroy']);

    //
    // Sesi Belajar (Study Sessions)
    //

    /** Daftar semua sesi belajar (dengan filter opsional) */
    Route::get('/study-sessions', [StudySessionController::class, 'index']);

    /** Buat sesi belajar baru */
    Route::post('/study-sessions', [StudySessionController::class, 'store']);

    /** Detail sesi belajar */
    Route::get('/study-sessions/{id}', [StudySessionController::class, 'show']);

    /** Perbarui sesi belajar */
    Route::put('/study-sessions/{id}', [StudySessionController::class, 'update']);

    /** Hapus sesi belajar */
    Route::delete('/study-sessions/{id}', [StudySessionController::class, 'destroy']);

    //
    // Tugas (Assignments)
    //

    /** Daftar semua tugas */
    Route::get('/assignments', [AssignmentController::class, 'index']);

    /** Buat tugas baru */
    Route::post('/assignments', [AssignmentController::class, 'store']);

    /** Perbarui tugas */
    Route::put('/assignments/{id}', [AssignmentController::class, 'update']);

    /** Hapus tugas */
    Route::delete('/assignments/{id}', [AssignmentController::class, 'destroy']);

    //
    // Analitik Progress Belajar
    //

    /** Data jam belajar per hari (7 hari terakhir) untuk Bar Chart */
    Route::get('/progress/study-hours-weekly', [ProgressController::class, 'studyHoursWeekly']);

    /** Distribusi jam belajar per mata pelajaran untuk Pie Chart */
    Route::get('/progress/subject-distribution', [ProgressController::class, 'subjectDistribution']);

    /** Statistik tugas selesai dan ringkasan progress */
    Route::get('/progress/completed-tasks', [ProgressController::class, 'completedTasks']);
});
