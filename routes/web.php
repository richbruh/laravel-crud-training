<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\UserController;

// Route / langsung ke UserController (dashboard CRUD)
Route::get('/', [UserController::class, 'index'])->name('home');

// Route users untuk CRUD operations
Route::resource('users', UserController::class);

// Route yang butuh auth
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';