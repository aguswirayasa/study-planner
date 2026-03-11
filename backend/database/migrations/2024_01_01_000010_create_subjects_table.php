<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Migration untuk membuat tabel subjects (mata pelajaran).
 *
 * Tabel ini menyimpan daftar mata pelajaran yang dimiliki setiap pengguna,
 * beserta warna label untuk identifikasi visual.
 */
return new class extends Migration
{
    /**
     * Menjalankan migrasi untuk membuat tabel subjects.
     */
    public function up(): void
    {
        Schema::create('subjects', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('name');
            $table->string('color', 7)->default('#3B82F6'); // Hex color code
            $table->timestamps();
        });
    }

    /**
     * Membalikkan migrasi dengan menghapus tabel subjects.
     */
    public function down(): void
    {
        Schema::dropIfExists('subjects');
    }
};
