<?php

namespace Database\Seeders;

use App\Models\StudySession;
use App\Models\Subject;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Seeder;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

/**
 * StudySessionSeeder membuat data contoh sesi belajar selama 30 hari terakhir.
 *
 * Menggunakan array dan perulangan for untuk menghasilkan sesi belajar
 * yang realistis dengan variasi topik, durasi, dan mata pelajaran.
 */
class StudySessionSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Array topik per mata pelajaran untuk data sesi yang realistis.
     *
     * @var array<string, list<string>>
     */
    private array $topicsBySubject = [
        'Matematika'       => ['Persamaan Kuadrat', 'Turunan Fungsi', 'Integral', 'Trigonometri', 'Matriks', 'Limit Fungsi'],
        'Bahasa Inggris'   => ['Reading Comprehension', 'Grammar & Tenses', 'Writing Essay', 'Listening Practice', 'Vocabulary'],
        'Fisika'           => ['Kinematika', 'Dinamika Newton', 'Termodinamika', 'Gelombang', 'Optik Geometri'],
        'Kimia'            => ['Titrasi Asam Basa', 'Ikatan Kimia', 'Larutan Elektrolit', 'Reaksi Redoks', 'Kimia Organik'],
        'Biologi'          => ['Fotosintesis', 'Sistem Pencernaan', 'Genetika Mendel', 'Ekosistem', 'Sel dan Jaringan'],
        'Sejarah'          => ['Kemerdekaan Indonesia', 'Revolusi Industri', 'Perang Dunia II', 'Orde Baru', 'Reformasi'],
        'Pemrograman'      => ['Algoritma & Struktur Data', 'OOP di Python', 'Web Development', 'Database SQL', 'Git & Version Control'],
        'Bahasa Indonesia' => ['Analisis Puisi', 'Teks Argumentasi', 'Resensi Buku', 'Paragraf Efektif', 'Ejaan dan Tanda Baca'],
    ];

    /**
     * Array durasi sesi dalam menit yang umum digunakan.
     *
     * @var list<int>
     */
    private array $durations = [30, 45, 60, 75, 90, 120];

    /**
     * Menjalankan seeder untuk sesi belajar.
     *
     * Menggunakan perulangan for selama 30 hari untuk membuat
     * 1–2 sesi belajar per hari dengan variasi yang beragam.
     *
     * @return void
     */
    public function run(): void
    {
        $user     = User::where('email', 'demo@studyplanner.com')->first();
        $subjects = Subject::where('user_id', $user->id)->get();

        if (!$user || $subjects->isEmpty()) {
            return;
        }

        $subjectList = $subjects->toArray();
        $today       = Carbon::today();

        // Perulangan for: buat sesi belajar untuk 30 hari terakhir
        for ($i = 30; $i >= 0; $i--) {
            $date = $today->copy()->subDays($i);

            // Skip beberapa hari untuk variasi (bukan belajar setiap hari)
            if ($i % 4 === 0 && $i !== 0) {
                continue;
            }

            // Tentukan jumlah sesi hari ini (1 atau 2)
            $sessionsPerDay = ($i % 5 === 0) ? 2 : 1;

            for ($s = 0; $s < $sessionsPerDay; $s++) {
                // Pilih mata pelajaran secara bergiliran menggunakan modulo
                $subjectIndex   = ($i + $s) % count($subjectList);
                $subject        = $subjectList[$subjectIndex];
                $subjectName    = $subject['name'];

                // Pilih topik berdasarkan mata pelajaran
                $topics   = $this->topicsBySubject[$subjectName] ?? ['Belajar Mandiri'];
                $topicIdx = ($i + $s) % count($topics);
                $topic    = $topics[$topicIdx];

                // Pilih durasi dari array durations
                $durationIdx = ($i * 3 + $s) % count($this->durations);
                $duration    = $this->durations[$durationIdx];

                StudySession::create([
                    'user_id'          => $user->id,
                    'subject_id'       => $subject['id'],
                    'topic'            => $topic,
                    'session_date'     => $date->format('Y-m-d'),
                    'duration_minutes' => $duration,
                    'notes'            => $s === 0 ? "Sesi belajar mandiri — fokus {$topic}." : null,
                ]);
            }
        }
    }
}
