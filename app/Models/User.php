<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

#[Table(key: 'user_id', timestamps: false)]
#[Fillable(['full_name', 'phone', 'email', 'username', 'address', 'identity_doc_type', 'identity_doc_url', 'password'])]
#[Hidden(['password_hash', 'recovery_pin_hash'])]
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable;

    protected $authPasswordName = 'password_hash';

    protected $rememberTokenName = '';

    public function setPasswordAttribute(string $password): void
    {
        $this->setAttribute('password_hash', $password);
    }

    public function customerBookings(): HasMany
    {
        return $this->hasMany(Booking::class, 'customer_id', 'user_id');
    }

    public function assignedBookings(): HasMany
    {
        return $this->hasMany(Booking::class, 'staff_id', 'user_id');
    }

    public function reviewedRentalExtensions(): HasMany
    {
        return $this->hasMany(RentalExtension::class, 'reviewed_by', 'user_id');
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'identity_doc_verified' => 'boolean',
            'password_hash' => 'hashed',
            'recovery_pin_hash' => 'hashed',
        ];
    }
}
