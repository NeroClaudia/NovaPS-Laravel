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
        Schema::create('devices', function (Blueprint $table) {
            $table->increments('device_id');
            $table->string('device_name', 50);
            $table->string('category', 20);
            $table->string('serial_number', 50)->unique();
            $table->decimal('price_per_day', 10, 2);
            $table->string('status', 20)->default('Available');
        });

        DB::statement("ALTER TABLE devices ADD CONSTRAINT chk_device_category CHECK (category IN ('PS3', 'PS4'))");
        DB::statement('ALTER TABLE devices ADD CONSTRAINT chk_device_price CHECK (price_per_day > 0)');
        DB::statement("ALTER TABLE devices ADD CONSTRAINT chk_device_status CHECK (status IN ('Available', 'Maintenance'))");

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('devices');
    }
};
