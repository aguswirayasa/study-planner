<?php

namespace App\Http\Controllers\Api;

use App\Models\Assignment;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

/**
 * ProgressController menyediakan data analitik untuk halaman progress belajar.
 *
 * Mengolah data sesi belajar dan tugas untuk menghasilkan statistik
 * dan data grafik yang digunakan pada frontend dashboard dan halaman progress.
 */
class ProgressController extends BaseController
{
    /**
     * Mendapatkan data jam belajar per hari dalam 7 hari terakhir.
     *
     * Digunakan untuk menampilkan Bar Chart pada dashboard dan halaman progress.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function studyHoursWeekly(Request $request): JsonResponse
    {
        $userId = $request->user()->id;

        // Array nama hari dalam Bahasa Indonesia
        $dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

        // Inisialisasi data untuk 7 hari terakhir
        $weeklyData = [];
        for ($i = 6; $i >= 0; $i--) {
            $date = Carbon::now()->subDays($i)->format('Y-m-d');
            $dayOfWeek = (int) Carbon::now()->subDays($i)->dayOfWeek;
            $weeklyData[$date] = [
                'day'   => $dayNames[$dayOfWeek],
                'date'  => $date,
                'hours' => 0,
            ];
        }

        // Query data sesi belajar dari database
        $sessions = DB::table('study_sessions')
            ->where('user_id', $userId)
            ->where('session_date', '>=', Carbon::now()->subDays(6)->format('Y-m-d'))
            ->where('session_date', '<=', Carbon::now()->format('Y-m-d'))
            ->select(
                'session_date',
                DB::raw('SUM(duration_minutes) as total_minutes')
            )
            ->groupBy('session_date')
            ->get();

        // Mengisi data jam belajar
        foreach ($sessions as $session) {
            $date = $session->session_date;
            if (isset($weeklyData[$date])) {
                $weeklyData[$date]['hours'] = round($session->total_minutes / 60, 1);
            }
        }

        return $this->sendResponse(array_values($weeklyData), 'Data jam belajar mingguan berhasil diambil.');
    }

    /**
     * Mendapatkan distribusi jam belajar per mata pelajaran.
     *
     * Digunakan untuk menampilkan Pie Chart pada dashboard dan halaman progress.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function subjectDistribution(Request $request): JsonResponse
    {
        $userId = $request->user()->id;

        $distribution = DB::table('study_sessions')
            ->join('subjects', 'study_sessions.subject_id', '=', 'subjects.id')
            ->where('study_sessions.user_id', $userId)
            ->select(
                'subjects.name',
                'subjects.color',
                DB::raw('SUM(study_sessions.duration_minutes) as total_minutes'),
                DB::raw('ROUND(SUM(study_sessions.duration_minutes) / 60, 1) as total_hours')
            )
            ->groupBy('subjects.id', 'subjects.name', 'subjects.color')
            ->orderByDesc('total_minutes')
            ->get();

        // Hitung total menit untuk menghitung persentase
        $totalMinutes = $distribution->sum('total_minutes');

        $result = $distribution->map(function ($item) use ($totalMinutes) {
            return [
                'name'         => $item->name,
                'color'        => $item->color,
                'total_hours'  => (float) $item->total_hours,
                'percentage'   => $totalMinutes > 0
                    ? round(($item->total_minutes / $totalMinutes) * 100, 1)
                    : 0,
            ];
        });

        return $this->sendResponse($result, 'Distribusi mata pelajaran berhasil diambil.');
    }

    /**
     * Mendapatkan statistik tugas selesai dan ringkasan progress belajar.
     *
     * Digunakan untuk menampilkan statistik pada dashboard dan kartu metrik.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function completedTasks(Request $request): JsonResponse
    {
        $user = $request->user();

        // Total tugas selesai
        $completedCount = $user->assignments()
            ->where('status', Assignment::STATUS_COMPLETED)
            ->count();

        // Total tugas
        $totalCount = $user->assignments()->count();

        // Total jam belajar
        $totalMinutes = $user->studySessions()->sum('duration_minutes');
        $totalHours   = round($totalMinutes / 60, 1);

        // Total sesi belajar
        $totalSessions = $user->studySessions()->count();

        // Jam belajar minggu ini
        $weekStart        = Carbon::now()->startOfWeek();
        $weeklyMinutes    = $user->studySessions()
            ->where('session_date', '>=', $weekStart->format('Y-m-d'))
            ->sum('duration_minutes');
        $weeklyHours = round($weeklyMinutes / 60, 1);

        // Mata pelajaran paling sering dipelajari
        $topSubject = DB::table('study_sessions')
            ->join('subjects', 'study_sessions.subject_id', '=', 'subjects.id')
            ->where('study_sessions.user_id', $user->id)
            ->select('subjects.name', DB::raw('COUNT(*) as session_count'))
            ->groupBy('subjects.id', 'subjects.name')
            ->orderByDesc('session_count')
            ->first();

        // Tugas mendatang (pending, 7 hari ke depan)
        $upcomingTasks = $user->assignments()
            ->with('subject')
            ->where('status', Assignment::STATUS_PENDING)
            ->where('due_date', '>=', Carbon::today()->format('Y-m-d'))
            ->where('due_date', '<=', Carbon::today()->addDays(7)->format('Y-m-d'))
            ->orderBy('due_date')
            ->get();

        return $this->sendResponse([
            'completed_tasks'  => $completedCount,
            'total_tasks'      => $totalCount,
            'total_hours'      => $totalHours,
            'total_sessions'   => $totalSessions,
            'weekly_hours'     => $weeklyHours,
            'top_subject'      => $topSubject ? $topSubject->name : '-',
            'upcoming_tasks'   => $upcomingTasks,
        ], 'Statistik tugas berhasil diambil.');
    }
}
