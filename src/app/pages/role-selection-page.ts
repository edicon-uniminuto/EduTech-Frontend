import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-role-selection-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      class="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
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

      <!-- Main content -->
      <div class="relative z-10 flex flex-col items-center px-4 max-w-4xl w-full text-center">
        <!-- Logo -->
        <div
          (click)="navigateTo('/')"
          class="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-2xl cursor-pointer hover:scale-105 transition-all"
          style="background-color: #FFC300;"
        >
          <svg class="w-8 h-8" style="color: #0D3B66;" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>

        <h2
          class="text-4xl font-bold text-white mb-2"
          style="font-family: 'Poppins', sans-serif;"
        >
          Selecciona tu Rol
        </h2>
        <p
          class="text-base mb-12 max-w-md opacity-75 text-white"
          style="font-family: 'Inter', sans-serif;"
        >
          Para brindarte la mejor experiencia de aprendizaje o enseñanza, por favor selecciona cómo ingresarás hoy.
        </p>

        <!-- Role Cards Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl w-full">
          <!-- Card Estudiante -->
          <div
            (click)="selectRole('student')"
            class="group bg-white rounded-3xl p-8 cursor-pointer shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border-2 border-transparent hover:border-amber-300 flex flex-col items-center"
          >
            <div
              class="w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
              style="background-color: #EBF5FB;"
            >
              <!-- Student Graduation Icon -->
              <svg class="w-10 h-10" style="color: #3498DB;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path d="M12 14l9-5-9-5-9 5 9 5z" />
                <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0v6m-6-6v2m12-2v2" />
              </svg>
            </div>
            
            <h3 class="text-xl font-bold mb-3" style="color: #0D3B66; font-family: 'Poppins', sans-serif;">
              Soy Estudiante
            </h3>
            <p class="text-sm opacity-60 text-slate-500 mb-6 leading-relaxed">
              Consulta tus tareas pendientes, sube tus entregas, recibe calificaciones y mantente en comunicación directa con tus docentes.
            </p>
            
            <span
              class="flex items-center gap-2 text-sm font-semibold transition-all group-hover:gap-3"
              style="color: #0D3B66;"
            >
              Ingresar como estudiante
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </div>

          <!-- Card Docente -->
          <div
            (click)="selectRole('teacher')"
            class="group bg-white rounded-3xl p-8 cursor-pointer shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border-2 border-transparent hover:border-amber-300 flex flex-col items-center"
          >
            <div
              class="w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
              style="background-color: #FDEDEC;"
            >
              <!-- Teacher/Presenter Icon -->
              <svg class="w-10 h-10" style="color: #E74C3C;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
              </svg>
            </div>
            
            <h3 class="text-xl font-bold mb-3" style="color: #0D3B66; font-family: 'Poppins', sans-serif;">
              Soy Docente
            </h3>
            <p class="text-sm opacity-60 text-slate-500 mb-6 leading-relaxed">
              Crea tareas para tus clases, revisa y evalúa las entregas de tus alumnos, asigna calificaciones y gestiona el chat.
            </p>
            
            <span
              class="flex items-center gap-2 text-sm font-semibold transition-all group-hover:gap-3"
              style="color: #0D3B66;"
            >
              Ingresar como docente
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </div>
        </div>

        <!-- Back Link -->
        <button
          (click)="navigateTo('/')"
          class="mt-12 text-sm flex items-center gap-2 font-medium opacity-50 hover:opacity-100 text-white transition-all cursor-pointer"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Volver al inicio
        </button>
      </div>
    </div>
  `
})
export class RoleSelectionPage {
  private authService = inject(AuthService);
  private router = inject(Router);

  selectRole(role: 'student' | 'teacher') {
    this.authService.setSelectedRole(role);
    this.router.navigate(['/login']);
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }
}
