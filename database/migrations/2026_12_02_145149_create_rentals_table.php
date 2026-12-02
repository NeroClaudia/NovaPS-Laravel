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
        Schema::create('rentals', function (Blueprint $table) {
            $table->increments('rental_id');
            $table->unsignedInteger('booking_id');
            $table->unsignedInteger('device_id');

            $table->timestampTz('start_time');
            $table->integer('duration_hours');
            $table->decimal('price_per_day', 10, 2);
            $table->string('rental_status', 20)->default('Booked');

            $table->timestampTz('rented_at')->nullable();
            $table->timestampTz('overdue_at')->nullable();
            $table->timestampTz('returned_at')->nullable();
            $table->string('condition_at_return', 100)->nullable();
            $table->timestampTz('late_fee_paid_at')->nullable();
            $table->string('late_fee_payment_method', 20)->nullable();

            // Foreign Keys
            $table->foreign('booking_id')
                ->references('booking_id')
                ->on('bookings')
                ->onDelete('cascade');

            $table->foreign('device_id')
                ->references('device_id')
                ->on('devices');

            // Unique Constraint
            $table->unique(['booking_id', 'device_id'], 'uq_booking_device');

            // Indexes
            $table->index('booking_id', 'idx_rental_booking');
            $table->index('device_id', 'idx_rental_device');
            $table->index('rental_status', 'idx_rental_status');
            $table->index('start_time', 'idx_rental_start');
        });

        // Check Constraints
        DB::statement('
            ALTER TABLE rentals ADD CONSTRAINT chk_rental_duration_hours
            CHECK (duration_hours >= 24 AND MOD(duration_hours, 24) = 0)
        ');

        DB::statement('
            ALTER TABLE rentals ADD CONSTRAINT chk_rental_price_per_day
            CHECK (price_per_day > 0)
        ');

        DB::statement("
            ALTER TABLE rentals ADD CONSTRAINT chk_rental_status
            CHECK (rental_status IN ('Booked', 'Rented', 'Overdue', 'Returned', 'Cancelled'))
        ");

        DB::statement("
            ALTER TABLE rentals ADD CONSTRAINT chk_rental_late_fee_method
            CHECK (late_fee_payment_method IN ('Cash', 'QRIS'))
        ");

        DB::statement('
            ALTER TABLE rentals ADD CONSTRAINT chk_late_fee_payment_consistency
            CHECK ((late_fee_paid_at IS NULL) = (late_fee_payment_method IS NULL))
        ');

        // View
        DB::statement("
            CREATE VIEW v_rental
            WITH (security_invoker = true) AS
            SELECT
                r.*,
                start_time + duration_hours * INTERVAL '1 hour' AS end_time,
                ((duration_hours / 24.0) * price_per_day)::NUMERIC(12, 2) AS total_cost
            FROM rentals r
        ");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        DB::statement('DROP VIEW IF EXISTS v_rental');
        Schema::dropIfExists('rentals');
    }
};
