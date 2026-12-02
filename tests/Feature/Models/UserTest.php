<?php

namespace Tests\Feature\Models;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class UserTest extends TestCase
{
    public function test_user_uses_the_custom_schema_and_password_column(): void
    {
        $user = User::factory()->make();

        $this->assertSame('users', $user->getTable());
        $this->assertSame('user_id', $user->getKeyName());
        $this->assertFalse($user->usesTimestamps());
        $this->assertSame('password_hash', $user->getAuthPasswordName());
        $this->assertSame('', $user->getRememberTokenName());
        $this->assertTrue(Hash::check('password', $user->getAuthPassword()));
    }
}
