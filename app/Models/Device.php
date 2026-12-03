<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Table(key: 'device_id', timestamps: false)]
#[Fillable([
    'device_name',
    'category',
    'serial_number',
    'price_per_day',
    'status'
])]
class Device extends Model
{
    public function rentals(): HasMany
    {
        return $this->hasMany(Rental::class, 'device_id', 'device_id');
    }

    protected function casts(): array
    {
        return [
            'price_per_day' => 'decimal:2',
        ];
    }
}
