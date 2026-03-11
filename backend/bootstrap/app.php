<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

/*
 * Konfigurasi bootstrap aplikasi Study Planner.
 *
 * Menginisialisasi Laravel dengan konfigurasi routing API dan middleware.
 * Menggunakan token-based authentication dengan Laravel Sanctum.
 * CORS dikonfigurasi melalui config/cors.php untuk komunikasi dengan
 * frontend React pada port 5173.
 */
return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // Daftarkan HandleCors sebagai global middleware agar aktif di semua request
        $middleware->prepend(\Illuminate\Http\Middleware\HandleCors::class);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        //
    })->create();
