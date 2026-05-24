import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../models/types';

@Component({
  selector: 'app-register-page',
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
      <div class="relative z-10 w-full max-w-lg mx-4 bg-white rounded-3xl shadow-2xl p-8 md:p-10 my-8">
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
            Crea tu Cuenta
          </h2>
          <p class="text-sm text-slate-400 mt-2" style="font-family: 'Inter', sans-serif;">
            Únete a la comunidad de aprendizaje EduTech
          </p>
        </div>

        <!-- Error Banner -->
        @if (errorMessage()) {
          <div class="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-100 flex items-center gap-3 text-sm text-rose-600">
            <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>{{ errorMessage() }}</span>
          </div>
        }

        <!-- Register Form -->
        <form (submit)="onSubmit($event)" class="space-y-5">
          <!-- Role selector -->
          <div>
            <label class="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Quiero Registrarme Como</label>
            <div class="grid grid-cols-2 gap-3">
              <button
                type="button"
                (click)="setRole('student')"
                class="py-2.5 rounded-xl border text-sm font-semibold transition-all"
                [class.bg-slate-50]="role() !== 'student'"
                [class.border-slate-200]="role() !== 'student'"
                [class.text-slate-500]="role() !== 'student'"
                [style.background-color]="role() === 'student' ? '#FFC300' : ''"
                [style.border-color]="role() === 'student' ? '#FFC300' : ''"
                [style.color]="role() === 'student' ? '#0D3B66' : ''"
              >
                Estudiante
              </button>
              <button
                type="button"
                (click)="setRole('teacher')"
                class="py-2.5 rounded-xl border text-sm font-semibold transition-all"
                [class.bg-slate-50]="role() !== 'teacher'"
                [class.border-slate-200]="role() !== 'teacher'"
                [class.text-slate-500]="role() !== 'teacher'"
                [style.background-color]="role() === 'teacher' ? '#FFC300' : ''"
                [style.border-color]="role() === 'teacher' ? '#FFC300' : ''"
                [style.color]="role() === 'teacher' ? '#0D3B66' : ''"
              >
                Docente
              </button>
            </div>
          </div>

          <!-- Name Input -->
          <div>
            <label class="block text-sm font-semibold text-slate-600 mb-1.5">Nombre Completo</label>
            <div class="relative">
              <input
                type="text"
                name="name"
                [(ngModel)]="name"
                required
                placeholder="Juan Pérez"
                class="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:border-slate-400 focus:bg-white transition-all text-slate-800"
              />
              <svg class="w-5 h-5 absolute left-3.5 top-3.5 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          </div>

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

          <!-- Courses Input -->
          <div>
            <label class="block text-sm font-semibold text-slate-600 mb-1.5">
              {{ role() === 'student' ? 'Asignaturas Inscritas (Separadas por comas)' : 'Asignaturas Dictadas (Separadas por comas)' }}
            </label>
            <div class="relative">
              <input
                type="text"
                name="courses"
                [(ngModel)]="courses"
                placeholder="Programación, Bases de Datos, Física"
                class="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:border-slate-400 focus:bg-white transition-all text-slate-800"
              />
              <svg class="w-5 h-5 absolute left-3.5 top-3.5 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
          </div>

          <!-- Password Input -->
          <div>
            <label class="block text-sm font-semibold text-slate-600 mb-1.5">Contraseña</label>
            <div class="relative">
              <input
                [type]="showPassword() ? 'text' : 'password'"
                name="password"
                [(ngModel)]="password"
                required
                placeholder="••••••••"
                class="w-full pl-10 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:border-slate-400 focus:bg-white transition-all text-slate-800"
              />
              <svg class="w-5 h-5 absolute left-3.5 top-3.5 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <!-- Toggle Visibility Button -->
              <button
                type="button"
                (click)="togglePassword()"
                class="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 focus:outline-none"
              >
                @if (showPassword()) {
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" /></svg>
                } @else {
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                }
              </button>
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
              <span>Registrando...</span>
            } @else {
              <span>Crear Cuenta</span>
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          </button>
        </form>

        <!-- Login Link -->
        <p class="mt-8 text-center text-sm text-slate-500" style="font-family: 'Inter', sans-serif;">
          ¿Ya tienes una cuenta?
          <a
            (click)="navigateTo('/login')"
            class="font-bold cursor-pointer hover:underline"
            style="color: #0D3B66;"
          >
            Inicia sesión aquí
          </a>
        </p>
      </div>
    </div>
  `
})
export class RegisterPage {
  private authService = inject(AuthService);
  private router = inject(Router);

  name = '';
  email = '';
  password = '';
  courses = '';
  role = signal<UserRole>('student');
  showPassword = signal<boolean>(false);
  isLoading = signal<boolean>(false);
  errorMessage = signal<string>('');

  constructor() {
    const savedRole = this.authService.selectedRole();
    if (savedRole) {
      this.role.set(savedRole);
    }
  }

  setRole(role: UserRole) {
    this.role.set(role);
  }

  togglePassword() {
    this.showPassword.update(v => !v);
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }

  onSubmit(event: Event) {
    event.preventDefault();
    if (!this.name || !this.email || !this.password) return;

    this.isLoading.set(true);
    this.errorMessage.set('');

    this.authService.register(this.name, this.email, this.role(), this.courses).subscribe({
      next: (user) => {
        this.isLoading.set(false);
        if (user.role === 'student') {
          this.router.navigate(['/student/dashboard']);
        } else {
          this.router.navigate(['/teacher/dashboard']);
        }
      },
      error: (err) => {
        this.isLoading.set(false);
        this.errorMessage.set(err || 'Error en el registro. Intenta con otro correo.');
      }
    });
  }
}
