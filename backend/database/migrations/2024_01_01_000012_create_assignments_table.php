<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Migration untuk membuat tabel assignments (tugas).
 *
 * Tabel ini menyimpan daftar tugas pengguna dengan informasi
 * judul, deskripsi, tanggal deadline, status, dan prioritas.
 */
return new class extends Migration
{
    /**
     * Menjalankan migrasi untuk membuat tabel assignments.
     */
    public function up(): void
    {
        Schema::create('assignments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('subject_id')->constrained()->onDelete('cascade');
            $table->string('title');
            $table->text('description')->nullable();
            $table->date('due_date');
            $table->enum('status', ['pending', 'completed'])->default('pending');
            $table->enum('priority', ['low', 'medium', 'high'])->default('medium');
            $table->timestamps();
        });
    }

    /**
     * Membalikkan migrasi dengan menghapus tabel assignments.
     */
    public function down(): void
    {
        Schema::dropIfExists('assignments');
    }
};
