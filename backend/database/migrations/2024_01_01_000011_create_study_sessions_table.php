<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Migration untuk membuat tabel study_sessions (sesi belajar).
 *
 * Tabel ini menyimpan riwayat sesi belajar pengguna, termasuk
 * mata pelajaran, topik, tanggal, durasi, dan catatan.
 */
return new class extends Migration
{
    /**
     * Menjalankan migrasi untuk membuat tabel study_sessions.
     */
    public function up(): void
    {
        Schema::create('study_sessions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('subject_id')->constrained()->onDelete('cascade');
            $table->string('topic');
            $table->date('session_date');
            $table->unsignedInteger('duration_minutes');
            $table->text('notes')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Membalikkan migrasi dengan menghapus tabel study_sessions.
     */
    public function down(): void
    {
        Schema::dropIfExists('study_sessions');
    }
};
