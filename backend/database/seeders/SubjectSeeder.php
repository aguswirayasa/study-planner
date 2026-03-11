<?php

namespace Database\Seeders;

use App\Models\Assignment;
use App\Models\Subject;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Seeder;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Support\Facades\Hash;

/**
 * SubjectSeeder membuat data contoh mata pelajaran untuk pengguna demo.
 *
 * Menggunakan array $subjects untuk iterasi pembuatan data.
 * Setiap mata pelajaran memiliki nama dan warna hex yang berbeda.
 */
class SubjectSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Array data mata pelajaran yang akan di-seed.
     *
     * @var array<int, array<string, string>>
     */
    private array $subjects = [
        ['name' => 'Matematika',         'color' => '#3B82F6'],
        ['name' => 'Bahasa Inggris',     'color' => '#10B981'],
        ['name' => 'Fisika',             'color' => '#F59E0B'],
        ['name' => 'Kimia',              'color' => '#8B5CF6'],
        ['name' => 'Biologi',            'color' => '#EF4444'],
        ['name' => 'Sejarah',            'color' => '#6366F1'],
        ['name' => 'Pemrograman',        'color' => '#EC4899'],
        ['name' => 'Bahasa Indonesia',   'color' => '#64748B'],
    ];

    /**
     * Menjalankan seeder untuk mata pelajaran.
     *
     * @return void
     */
    public function run(): void
    {
        $user = User::where('email', 'demo@studyplanner.com')->first();

        if (!$user) {
            return;
        }

        // Iterasi array $subjects menggunakan foreach untuk buat data
        foreach ($this->subjects as $subjectData) {
            Subject::create([
                'user_id' => $user->id,
                'name'    => $subjectData['name'],
                'color'   => $subjectData['color'],
            ]);
        }
    }
}
