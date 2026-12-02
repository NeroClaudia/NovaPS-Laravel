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
        Schema::create('rental_extensions', function (Blueprint $table) {
            $table->increments('extension_id');
            $table->unsignedInteger('rental_id');
            $table->integer('extra_days');
            $table->string('status', 25)->default('PendingPayment');
            $table->string('payment_proof_url', 255)->nullable();
            $table->timestampTz('created_at')->useCurrent();
            $table->timestampTz('reviewed_at')->nullable();
            $table->unsignedInteger('reviewed_by')->nullable();

            // foreign key
            $table->foreign('rental_id')
                ->references('rental_id')
                ->on('rentals');

            $table->foreign('reviewed_by')
                ->references('user_id')
                ->on('users');

            $table->index('status', 'idx_extension_status');
        });

        // Check Constraints
        DB::statement('
            ALTER TABLE rental_extensions ADD CONSTRAINT chk_extension_extra_days
            CHECK (extra_days BETWEEN 1 AND 6)
        ');

        DB::statement("
            ALTER TABLE rental_extensions ADD CONSTRAINT chk_extension_status
            CHECK (status IN (
                'PendingPayment',
                'AwaitingVerification',
                'Approved',
                'Rejected',
                'Expired'
            ))
        ");

        DB::statement("
            ALTER TABLE rental_extensions ADD CONSTRAINT chk_extension_review
            CHECK (
                (
                    status IN ('Approved', 'Rejected')
                    AND reviewed_at IS NOT NULL
                    AND reviewed_by IS NOT NULL
                )
                OR
                (
                    status IN ('PendingPayment', 'AwaitingVerification', 'Expired')
                    AND reviewed_at IS NULL
                    AND reviewed_by IS NULL
                )
            )
        ");

        DB::statement("
            ALTER TABLE rental_extensions ADD CONSTRAINT chk_extension_proof
            CHECK (
                status NOT IN ('AwaitingVerification', 'Approved')
                OR payment_proof_url IS NOT NULL
            )
        ");

        // Partial Unique Index (khusus PostgreSQL)
        DB::statement("
            CREATE UNIQUE INDEX uq_active_rental_extensions
            ON rental_extensions (rental_id)
            WHERE status IN ('PendingPayment', 'AwaitingVerification')
        ");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rental_extensions');
    }
};
