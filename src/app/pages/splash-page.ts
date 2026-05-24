import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-splash-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      class="min-h-screen flex flex-col items-center justify-center relative overflow-hidden text-white"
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
      <div
        class="absolute top-1/3 left-10 w-32 h-32 rounded-full opacity-5 bg-white"
      ></div>

      <!-- Main content -->
      <div class="relative z-10 flex flex-col items-center text-center px-8 max-w-2xl">
        <!-- Logo -->
        <div
          class="w-24 h-24 rounded-3xl flex items-center justify-center mb-8 shadow-2xl"
          style="background-color: #FFC300;"
        >
          <!-- BookOpen Icon -->
          <svg class="w-12 h-12" style="color: #0D3B66;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>

        <h1
          class="text-6xl font-bold text-white mb-4 tracking-tight"
          style="font-family: 'Poppins', sans-serif;"
        >
          EduTech
        </h1>
        <p
          class="text-2xl font-medium mb-4"
          style="color: #FFD966; font-family: 'Poppins', sans-serif;"
        >
          Organiza tu aprendizaje en un solo lugar
        </p>
        <p
          class="text-base mb-12 max-w-lg leading-relaxed opacity-70"
          style="font-family: 'Inter', sans-serif;"
        >
          La plataforma educativa que conecta docentes y estudiantes para una gestión académica eficiente, clara y centralizada.
        </p>

        <!-- Feature pills -->
        <div class="flex flex-wrap gap-3 justify-center mb-12">
          @for (pill of features; track pill.text) {
            <div
              class="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10"
            >
              <!-- Icon conditional -->
              @if (pill.icon === 'users') {
                <svg class="w-4 h-4" style="color: #FFC300;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              } @else if (pill.icon === 'award') {
                <svg class="w-4 h-4" style="color: #FFC300;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
              } @else {
                <svg class="w-4 h-4" style="color: #FFC300;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
              }
              <span class="text-sm" style="font-family: 'Inter', sans-serif;">{{ pill.text }}</span>
            </div>
          }
        </div>

        <!-- CTA Button -->
        <button
          (click)="navigateTo('/select-role')"
          class="group flex items-center gap-3 px-10 py-4 rounded-2xl text-lg font-bold shadow-2xl transition-all duration-300 hover:scale-105"
          style="background-color: #FFC300; color: #0D3B66; font-family: 'Poppins', sans-serif;"
          onmouseenter="this.style.backgroundColor='#FFD966'"
          onmouseleave="this.style.backgroundColor='#FFC300'"
        >
          Comenzar
          <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>

        <p
          (click)="navigateTo('/login')"
          class="mt-6 text-sm cursor-pointer hover:underline opacity-50 hover:opacity-100 transition-all"
          style="font-family: 'Inter', sans-serif;"
        >
          ¿Ya tienes cuenta? Inicia sesión
        </p>
      </div>

      <!-- Bottom stats -->
      <div
        class="absolute bottom-0 left-0 right-0 border-t border-white/10"
      >
        <div class="flex justify-center gap-16 py-6">
          @for (stat of stats; track stat.label) {
            <div class="text-center">
              <p class="text-2xl font-bold" style="color: #FFC300; font-family: 'Poppins', sans-serif;">
                {{ stat.value }}
              </p>
              <p class="text-xs opacity-50" style="font-family: 'Inter', sans-serif;">
                {{ stat.label }}
              </p>
            </div>
          }
        </div>
      </div>
    </div>
  `
})
export class SplashPage {
  private router = inject(Router);

  features = [
    { icon: 'users', text: 'Gestión de roles' },
    { icon: 'award', text: 'Retroalimentación' },
    { icon: 'trending', text: 'Progreso académico' }
  ];

  stats = [
    { value: '500+', label: 'Estudiantes' },
    { value: '50+', label: 'Docentes' },
    { value: '1200+', label: 'Tareas gestionadas' }
  ];

  navigateTo(path: string) {
    this.router.navigate([path]);
  }
}
