<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Table(key: 'payment_id', timestamps: false)]
#[Fillable([
    'payment_method',
    'payment_status',
    'payment_expires_at',
    'payment_proof_url',
    'payment_verified_at',
    'paid_at'
])]
class Payment extends Model
{
    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class, 'booking_id', 'booking_id');
    }

    protected function casts(): array
    {
        return [
            'payment_expires_at' => 'datetime',
            'payment_verified_at' => 'datetime',
            'paid_at' => 'datetime'
        ];
    }
}
