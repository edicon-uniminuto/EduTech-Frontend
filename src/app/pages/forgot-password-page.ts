import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-forgot-password-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div
      class="min-h-screen flex items-center justify-center relative overflow-hidden"
      style="background-color: #0D3B66;"
    >
      <!-- Background decorations -->
      <div
        class="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10"
        style="background-color: #FFC300; transform: translate(30%, -30%);"
      ></div>
      <div
        class="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10"
        style="background-color: #FFC300; transform: translate(-30%, 30%);"
      ></div>

      <!-- Main card container -->
      <div class="relative z-10 w-full max-w-md mx-4 bg-white rounded-3xl shadow-2xl p-8 md:p-10">
        <!-- Header -->
        <div class="flex flex-col items-center text-center mb-8">
          <div
            (click)="navigateTo('/')"
            class="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 shadow-xl cursor-pointer hover:scale-105 transition-all"
            style="background-color: #FFC300;"
          >
            <svg class="w-6 h-6" style="color: #0D3B66;" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h2 class="text-3xl font-bold" style="color: #0D3B66; font-family: 'Poppins', sans-serif;">
            Recuperar Contraseña
          </h2>
          <p class="text-sm text-slate-400 mt-2" style="font-family: 'Inter', sans-serif;">
            Te enviaremos las instrucciones de recuperación
          </p>
        </div>

        @if (isSubmitted()) {
          <!-- Success State -->
          <div class="text-center py-4">
            <div class="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-100">
              <svg class="w-8 h-8 text-emerald-500" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-800 mb-2">¡Correo Enviado!</h3>
            <p class="text-sm text-slate-500 mb-6 px-4">
              Hemos enviado un enlace de restauración a <strong>{{ email }}</strong>. Por favor revisa tu bandeja de entrada y correo no deseado.
            </p>
            <button
              (click)="navigateTo('/login')"
              class="px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
              style="background-color: #0D3B66; color: #fff;"
              onmouseenter="this.style.backgroundColor='#081F3F'"
              onmouseleave="this.style.backgroundColor='#0D3B66'"
            >
              Volver al inicio de sesión
            </button>
          </div>
        } @else {
          <!-- Form State -->
          <form (submit)="onSubmit($event)" class="space-y-5">
            <!-- Email Input -->
            <div>
              <label class="block text-sm font-semibold text-slate-600 mb-1.5">Correo Electrónico</label>
              <div class="relative">
                <input
                  type="email"
                  name="email"
                  [(ngModel)]="email"
                  required
                  placeholder="correo@ejemplo.com"
                  class="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:border-slate-400 focus:bg-white transition-all text-slate-800"
                />
                <svg class="w-5 h-5 absolute left-3.5 top-3.5 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.206" />
                </svg>
              </div>
            </div>

            <!-- Submit Button -->
            <button
              type="submit"
              [disabled]="isLoading()"
              class="w-full py-3.5 rounded-2xl font-bold shadow-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer hover:shadow-yellow-500/10 text-white"
              style="background-color: #0D3B66;"
              onmouseenter="this.style.backgroundColor='#081F3F'"
              onmouseleave="this.style.backgroundColor='#0D3B66'"
            >
              @if (isLoading()) {
                <span>Enviando...</span>
              } @else {
                <span>Enviar Instrucciones</span>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              }
            </button>
          </form>

          <!-- Back to login link -->
          <div class="mt-8 text-center">
            <button
              (click)="navigateTo('/login')"
              class="text-sm font-semibold flex items-center gap-2 justify-center mx-auto transition-all cursor-pointer opacity-70 hover:opacity-100"
              style="color: #0D3B66;"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Volver al inicio de sesión
            </button>
          </div>
        }
      </div>
    </div>
  `
})
export class ForgotPasswordPage {
  private router = inject(Router);

  email = '';
  isLoading = signal<boolean>(false);
  isSubmitted = signal<boolean>(false);

  navigateTo(path: string) {
    this.router.navigate([path]);
  }

  onSubmit(event: Event) {
    event.preventDefault();
    if (!this.email) return;

    this.isLoading.set(true);
    setTimeout(() => {
      this.isLoading.set(false);
      this.isSubmitted.set(true);
    }, 1200);
  }
}
