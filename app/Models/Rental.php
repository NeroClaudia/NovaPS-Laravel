<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Table(key: 'rental_id', timestamps: false)]
#[Fillable([
    'booking_id',
    'device_id',
    'start_time',
    'duration_hours',
    'price_per_day',
    'rental_status',
    'rented_at',
    'overdue_at',
    'returned_at',
    'condition_at_return',
    'late_fee_paid_at',
    'late_fee_payment_method'
])]
class Rental extends Model
{
    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class, 'booking_id', 'booking_id');
    }

    public function device(): BelongsTo
    {
        return $this->belongsTo(Device::class, 'device_id', 'device_id');
    }

    public function rentalExtensions(): HasMany
    {
        return $this->hasMany(RentalExtension::class, 'rental_id', 'rental_id');
    }

    protected function casts(): array
    {
        return [
            'start_time' => 'datetime',
            'price_per_day' => 'decimal:2',
            'rented_at' => 'datetime',
            'overdue_at' => 'datetime',
            'returned_at' => 'datetime',
            'late_fee_paid_at' => 'datetime' 
        ];
    }
}
