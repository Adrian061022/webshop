<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            'name' => 'Admin User',
            'email' => 'admin@webshop.com',
            'password' => Hash::make('password123'),
        ]);

        User::create([
            'name' => 'Test Admin',
            'email' => 'test@webshop.com',
            'password' => Hash::make('test123'),
        ]);
    }
}
