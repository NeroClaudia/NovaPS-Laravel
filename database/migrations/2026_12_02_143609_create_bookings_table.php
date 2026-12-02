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
        Schema::create('bookings', function (Blueprint $table) {
            $table->increments('booking_id');
            $table->string('booking_code', 8)
                ->unique()
                ->default(DB::raw('UPPER(SUBSTR(MD5(RANDOM()::text || CLOCK_TIMESTAMP()::text), 1, 8))'));

            $table->unsignedInteger('customer_id');
            $table->unsignedInteger('staff_id')->nullable();

            $table->string('fulfillment_status', 20)->default('Pending');
            $table->timestampTz('shipped_at')->nullable();
            $table->timestampTz('completed_at')->nullable();
            $table->timestampTz('created_at')->useCurrent();

            $table->string('cancel_reason', 255)->nullable();
            $table->timestampTz('cancelled_at')->nullable();

            $table->text('address_snapshot');
            $table->decimal('delivery_latitude', 10, 7)->nullable();
            $table->decimal('delivery_longitude', 10, 7)->nullable();
            $table->string('additional_notes', 300)->nullable();

            // Foreign Keys
            $table->foreign('customer_id')->references('user_id')->on('users');
            $table->foreign('staff_id')->references('user_id')->on('users');

            // Indexes
            $table->index('customer_id', 'idx_booking_customer');
            $table->index('fulfillment_status', 'idx_booking_fulfillment');
        });

        DB::statement("
            ALTER TABLE bookings ADD CONSTRAINT chk_booking_fulfillment_status
            CHECK (fulfillment_status IN ('Pending', 'Shipped', 'Complete', 'Cancelled'))
        ");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};
