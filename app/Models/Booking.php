<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

#[Table(key: 'booking_id', timestamps: false)]
#[Fillable([
    'customer_id',
    'staff_id',
    'fulfillment_status',
    'shipped_at',
    'completed_at',
    'cancel_reason',
    'cancelled_at',
    'address_snapshot',
    'delivery_latitude',
    'delivery_longitude',
    'additional_notes',
])]
class Booking extends Model
{
    public function customer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'customer_id', 'user_id');
    }

    public function staff(): BelongsTo
    {
        return $this->belongsTo(User::class, 'staff_id', 'user_id');
    }

    public function payment(): HasOne
    {
        return $this->hasOne(Payment::class, 'booking_id', 'booking_id');
    }

    public function rentals(): HasMany
    {
        return $this->hasMany(Rental::class, 'booking_id', 'booking_id');
    }

    protected function casts(): array
    {
        return [
            'created_at' => 'datetime',
            'shipped_at' => 'datetime',
            'completed_at' => 'datetime',
            'cancelled_at' => 'datetime',
        ];
    }
}