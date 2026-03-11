<?php

namespace Database\Seeders;

use App\Models\Assignment;
use App\Models\Subject;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Seeder;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

/**
 * AssignmentSeeder membuat data contoh tugas dengan berbagai status dan prioritas.
 *
 * Data tugas dibagi menjadi: tugas yang sudah selesai (completed),
 * tugas yang sedang berjalan (pending), dan tugas mendatang.
 * Menggunakan array multidimensi dan perulangan foreach.
 */
class AssignmentSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Menjalankan seeder untuk tugas.
     *
     * @return void
     */
    public function run(): void
    {
        $user     = User::where('email', 'demo@studyplanner.com')->first();
        $subjects = Subject::where('user_id', $user->id)->get()->keyBy('name');

        if (!$user || $subjects->isEmpty()) {
            return;
        }

        $today = Carbon::today();

        /**
         * Array data tugas: [subject_name, title, due_date_offset_days, priority, status, description]
         * Offset positif = hari ke depan, negatif = hari yang lalu
         *
         * @var list<array>
         */
        $assignments = [
            // ── Tugas selesai (completed) ────────────────────────────────
            [
                'subject'     => 'Matematika',
                'title'       => 'Latihan Soal Turunan Fungsi',
                'offset'      => -20,
                'priority'    => Assignment::PRIORITY_MEDIUM,
                'status'      => Assignment::STATUS_COMPLETED,
                'description' => 'Kerjakan soal halaman 45–52 buku paket.',
            ],
            [
                'subject'     => 'Bahasa Inggris',
                'title'       => 'Essay: My Future Career',
                'offset'      => -15,
                'priority'    => Assignment::PRIORITY_HIGH,
                'status'      => Assignment::STATUS_COMPLETED,
                'description' => 'Tulis essay 300 kata tentang cita-cita karir.',
            ],
            [
                'subject'     => 'Fisika',
                'title'       => 'Laporan Praktikum Kinematika',
                'offset'      => -10,
                'priority'    => Assignment::PRIORITY_HIGH,
                'status'      => Assignment::STATUS_COMPLETED,
                'description' => 'Laporan hasil percobaan gerak lurus beraturan.',
            ],
            [
                'subject'     => 'Kimia',
                'title'       => 'Rangkuman Ikatan Kimia',
                'offset'      => -8,
                'priority'    => Assignment::PRIORITY_LOW,
                'status'      => Assignment::STATUS_COMPLETED,
                'description' => null,
            ],
            [
                'subject'     => 'Biologi',
                'title'       => 'Diagram Siklus Sel',
                'offset'      => -5,
                'priority'    => Assignment::PRIORITY_MEDIUM,
                'status'      => Assignment::STATUS_COMPLETED,
                'description' => 'Buat diagram siklus sel lengkap beserta keterangannya.',
            ],
            [
                'subject'     => 'Pemrograman',
                'title'       => 'Implementasi Linked List',
                'offset'      => -3,
                'priority'    => Assignment::PRIORITY_HIGH,
                'status'      => Assignment::STATUS_COMPLETED,
                'description' => 'Implementasikan single linked list dengan operasi insert, delete, search.',
            ],

            // ── Tugas mendatang (pending, dalam 7 hari) ──────────────────
            [
                'subject'     => 'Matematika',
                'title'       => 'Ujian Tengah Semester — Kalkulus',
                'offset'      => 2,
                'priority'    => Assignment::PRIORITY_HIGH,
                'status'      => Assignment::STATUS_PENDING,
                'description' => 'Materi: turunan, integral, dan limit fungsi.',
            ],
            [
                'subject'     => 'Fisika',
                'title'       => 'Laporan Praktikum Termodinamika',
                'offset'      => 3,
                'priority'    => Assignment::PRIORITY_HIGH,
                'status'      => Assignment::STATUS_PENDING,
                'description' => 'Laporan percobaan hukum Gay-Lussac.',
            ],
            [
                'subject'     => 'Bahasa Inggris',
                'title'       => 'Presentasi Writing Assignment',
                'offset'      => 4,
                'priority'    => Assignment::PRIORITY_MEDIUM,
                'status'      => Assignment::STATUS_PENDING,
                'description' => 'Presentasikan essay yang sudah dibuat.',
            ],
            [
                'subject'     => 'Kimia',
                'title'       => 'Kuis Reaksi Redoks',
                'offset'      => 5,
                'priority'    => Assignment::PRIORITY_MEDIUM,
                'status'      => Assignment::STATUS_PENDING,
                'description' => null,
            ],
            [
                'subject'     => 'Biologi',
                'title'       => 'Makalah Ekosistem Hutan Hujan Tropis',
                'offset'      => 6,
                'priority'    => Assignment::PRIORITY_MEDIUM,
                'status'      => Assignment::STATUS_PENDING,
                'description' => 'Maks 1500 kata, sertakan gambar dan referensi ilmiah.',
            ],

            // ── Tugas yang masih pending (deadline lebih jauh) ───────────
            [
                'subject'     => 'Pemrograman',
                'title'       => 'Project Akhir: Aplikasi CRUD',
                'offset'      => 14,
                'priority'    => Assignment::PRIORITY_HIGH,
                'status'      => Assignment::STATUS_PENDING,
                'description' => 'Buat aplikasi CRUD lengkap menggunakan framework pilihan.',
            ],
            [
                'subject'     => 'Sejarah',
                'title'       => 'Esai Analisis Kemerdekaan Indonesia',
                'offset'      => 10,
                'priority'    => Assignment::PRIORITY_LOW,
                'status'      => Assignment::STATUS_PENDING,
                'description' => 'Analisis faktor-faktor yang mendorong kemerdekaan RI.',
            ],
            [
                'subject'     => 'Bahasa Indonesia',
                'title'       => 'Resensi Novel Laskar Pelangi',
                'offset'      => 12,
                'priority'    => Assignment::PRIORITY_LOW,
                'status'      => Assignment::STATUS_PENDING,
                'description' => 'Tulis resensi min. 500 kata dengan unsur intrinsik dan ekstrinsik.',
            ],
        ];

        // Iterasi array $assignments menggunakan foreach
        foreach ($assignments as $item) {
            // Percabangan: cek apakah subject exists sebelum membuat tugas
            if (!isset($subjects[$item['subject']])) {
                continue;
            }

            $subject = $subjects[$item['subject']];
            $dueDate = $today->copy()->addDays($item['offset'])->format('Y-m-d');

            Assignment::create([
                'user_id'     => $user->id,
                'subject_id'  => $subject->id,
                'title'       => $item['title'],
                'description' => $item['description'],
                'due_date'    => $dueDate,
                'priority'    => $item['priority'],
                'status'      => $item['status'],
            ]);
        }
    }
}
