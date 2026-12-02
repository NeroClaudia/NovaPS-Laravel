<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->increments('user_id');
            $table->string('role', 20)->default('customer');
            $table->string('full_name', 100);
            $table->string('phone', 20)->nullable()->unique();
            $table->string('email', 100)->nullable();
            $table->string('username', 50)->unique()->nullable();
            $table->string('address', 255)->nullable();
            $table->string('password_hash', 255)->nullable();
            $table->string('recovery_pin_hash', 255)->nullable();
            $table->string('identity_doc_type', 20)->nullable();
            $table->string('identity_doc_url', 255)->nullable();
            $table->boolean('identity_doc_verified')->default(false);
        });

        DB::statement("ALTER TABLE users ADD CONSTRAINT chk_users_role CHECK (role IN ('customer', 'admin', 'owner'))");
        DB::statement("ALTER TABLE users ADD CONSTRAINT chk_users_identity_doc_type CHECK (identity_doc_type IN ('Kartu Pelajar', 'KTP', 'SIM', 'KTM'))");
        DB::statement("
            ALTER TABLE users ADD CONSTRAINT chk_user_role_fields CHECK (
                (role = 'customer' AND phone IS NOT NULL) OR
                (role IN ('admin', 'owner') AND username IS NOT NULL AND password_hash IS NOT NULL)
            )
        ");

        DB::statement('CREATE UNIQUE INDEX uq_users_email_lower ON users (lower(email))');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};
