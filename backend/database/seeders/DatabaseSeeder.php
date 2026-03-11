<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

/**
 * DatabaseSeeder adalah entry point utama untuk seeding database.
 *
 * Membuat akun demo dan memanggil seeder lain secara berurutan:
 * SubjectSeeder → StudySessionSeeder → AssignmentSeeder.
 */
class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Menjalankan semua seeder aplikasi.
     *
     * @return void
     */
    public function run(): void
    {
        // Buat atau ambil user demo
        User::firstOrCreate(
            ['email' => 'demo@studyplanner.com'],
            [
                'name'     => 'Budi Santoso',
                'password' => Hash::make('password'),
            ]
        );

        // Panggil seeder secara berurutan
        $this->call([
            SubjectSeeder::class,
            StudySessionSeeder::class,
            AssignmentSeeder::class,
        ]);
    }
}
