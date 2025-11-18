<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\Formulaire\FormulaireControlleur;
use App\Http\Controllers\Modal\ModalController;
use App\Http\Controllers\Table\TableController;
use App\Http\Controllers\Element\ElementController;
use App\Http\Controllers\Login\LoginController;
use App\Http\Controllers\Errer\ErrerController;
use App\Http\Controllers\Widget\WidgetController;
use App\Http\Controllers\chart\ChartController;
/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

Route::get('/',[AdminController::class,'index'])->name('admin');
Route::get('/Bouton',[AdminController::class,'bouton'])->name('bouton');

Route::get('/Menu',[AdminController::class,'menu'])->name('menu');
Route::get('/Sidebars',[AdminController::class,'sidebars'])->name('sidebars');
Route::get('/Table',[AdminController::class,'table'])->name('table');


Route::get('/vue',[AdminController::class,'vue'])->name('vue');
Route::get('/accordeon',[AdminController::class,'accordeon'])->name('accordeon');

Route::get('/table',[TableController::class,'table'])->name('table');

Route::prefix('formulaire')->group(function () {
    Route::get('/',[FormulaireControlleur::class,'formulaire'])->name('formulaire');
});

Route::prefix('Modal')->group(function () {
    Route::get('/',[ModalController::class,'modal'])->name('modal');
});

Route::prefix('Element')->group(function () {
    Route::get('/',[ElementController::class,'Element'])->name('Element');
});

Route::prefix('Login')->group(function () {
    Route::get('/',[LoginController::class,'login'])->name('login');
});

Route::prefix('inscription')->group(function () {
    Route::get('/',[LoginController::class,'inscription'])->name('inscription');
});

Route::prefix('404')->group(function () {
    Route::get('/',[ErrerController::class,'errer'])->name('404');
});

Route::prefix('widget')->group(function () {
    Route::get('/',[WidgetController::class,'index'])->name('widget');
});

Route::prefix('chart')->group(function () {
    Route::get('/',[ChartController::class,'index'])->name('chart');
});

