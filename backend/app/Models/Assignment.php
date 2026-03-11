<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Model Assignment merepresentasikan tugas dalam aplikasi Study Planner.
 *
 * Setiap tugas memiliki judul, deskripsi, tanggal deadline, status (pending/completed),
 * dan prioritas (low/medium/high). Tugas dikaitkan dengan satu mata pelajaran
 * dan satu pengguna.
 *
 * @property int $id
 * @property int $user_id
 * @property int $subject_id
 * @property string $title
 * @property string|null $description
 * @property \Illuminate\Support\Carbon $due_date
 * @property string $status Nilai: 'pending' | 'completed'
 * @property string $priority Nilai: 'low' | 'medium' | 'high'
 * @property \Illuminate\Support\Carbon $created_at
 * @property \Illuminate\Support\Carbon $updated_at
 */
class Assignment extends Model
{
    use HasFactory;

    /**
     * Nilai status yang valid untuk tugas.
     */
    public const STATUS_PENDING = 'pending';
    public const STATUS_COMPLETED = 'completed';

    /**
     * Nilai prioritas yang valid untuk tugas.
     */
    public const PRIORITY_LOW = 'low';
    public const PRIORITY_MEDIUM = 'medium';
    public const PRIORITY_HIGH = 'high';

    /**
     * Atribut yang dapat diisi secara massal.
     *
     * @var list<string>
     */
    protected $fillable = [
        'user_id',
        'subject_id',
        'title',
        'description',
        'due_date',
        'status',
        'priority',
    ];

    /**
     * Mendefinisikan casting tipe data atribut model.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'due_date' => 'date',
        ];
    }

    /**
     * Memeriksa apakah tugas sudah selesai.
     */
    public function isCompleted(): bool
    {
        return $this->status === self::STATUS_COMPLETED;
    }

    /**
     * Mendapatkan pengguna pemilik tugas ini.
     *
     * @return BelongsTo<User, Assignment>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Mendapatkan mata pelajaran dari tugas ini.
     *
     * @return BelongsTo<Subject, Assignment>
     */
    public function subject(): BelongsTo
    {
        return $this->belongsTo(Subject::class);
    }
}
