<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Model StudySession merepresentasikan sesi belajar dalam aplikasi Study Planner.
 *
 * Setiap sesi belajar mencatat topik yang dipelajari, tanggal, durasi dalam menit,
 * dan catatan opsional. Sesi belajar dikaitkan dengan satu mata pelajaran dan
 * satu pengguna.
 *
 * @property int $id
 * @property int $user_id
 * @property int $subject_id
 * @property string $topic
 * @property \Illuminate\Support\Carbon $session_date
 * @property int $duration_minutes
 * @property string|null $notes
 * @property \Illuminate\Support\Carbon $created_at
 * @property \Illuminate\Support\Carbon $updated_at
 */
class StudySession extends Model
{
    use HasFactory;

    /**
     * Atribut yang dapat diisi secara massal.
     *
     * @var list<string>
     */
    protected $fillable = [
        'user_id',
        'subject_id',
        'topic',
        'session_date',
        'duration_minutes',
        'notes',
    ];

    /**
     * Mendefinisikan casting tipe data atribut model.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'session_date' => 'date',
            'duration_minutes' => 'integer',
        ];
    }

    /**
     * Mendapatkan pengguna pemilik sesi belajar ini.
     *
     * @return BelongsTo<User, StudySession>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Mendapatkan mata pelajaran dari sesi belajar ini.
     *
     * @return BelongsTo<Subject, StudySession>
     */
    public function subject(): BelongsTo
    {
        return $this->belongsTo(Subject::class);
    }
}
