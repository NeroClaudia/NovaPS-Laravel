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
        Schema::create('payments', function (Blueprint $table) {
            $table->increments('payment_id');
            $table->unsignedInteger('booking_id')->unique();
            $table->string('payment_method', 20);
            $table->string('payment_status', 30)->default('Pending');
            $table->timestampTz('payment_expires_at')->nullable();
            $table->string('payment_proof_url', 255)->nullable();
            $table->timestampTz('payment_verified_at')->nullable();
            $table->timestampTz('paid_at')->nullable();

            $table->foreign('booking_id')
                ->references('booking_id')
                ->on('bookings')
                ->onDelete('cascade');
        });

        DB::statement("
            ALTER TABLE payments ADD CONSTRAINT chk_payment_method
            CHECK (payment_method IN ('QRIS', 'Cash'))
        ");

        DB::statement("
            ALTER TABLE payments ADD CONSTRAINT chk_payment_status
            CHECK (payment_status IN (
                'Pending',
                'AwaitingVerification',
                'Paid',
                'Expired',
                'Rejected',
                'Cancelled'
            ))
        ");

        DB::statement("
            ALTER TABLE payments ADD CONSTRAINT chk_payment_consistency
            CHECK ((payment_status = 'Paid') = (payment_verified_at IS NOT NULL))
        ");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};
