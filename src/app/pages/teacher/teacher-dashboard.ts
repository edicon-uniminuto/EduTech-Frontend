import { Component, inject, computed, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TeacherSidebar } from '../../components/layout/teacher-sidebar';
import { TopBar } from '../../components/layout/top-bar';
import { TaskService } from '../../services/task.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-teacher-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, TeacherSidebar, TopBar],
  template: `
    <div class="flex min-h-screen" style="background-color: #F4F6F8;">
      <app-teacher-sidebar></app-teacher-sidebar>

      <div class="flex-1 ml-64 flex flex-col min-h-screen">
        <app-top-bar [title]="'¡Hola, ' + teacherName() + '!'"></app-top-bar>

        <main class="flex-1 p-6 overflow-y-auto">
          <!-- Summary Metrics Cards -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
            @for (stat of stats(); track stat.label) {
              <div
                class="bg-white rounded-3xl p-5 shadow-sm flex items-center gap-4 border border-slate-100"
              >
                <div
                  class="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                  [style.background-color]="stat.bg"
                >
                  @if (stat.icon === 'users') {
                    <svg class="w-6 h-6" [style.color]="stat.color" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                  } @else if (stat.icon === 'tasks') {
                    <svg class="w-6 h-6" [style.color]="stat.color" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                  } @else {
                    <svg class="w-6 h-6" [style.color]="stat.color" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                  }
                </div>
                <div>
                  <p class="text-3xl font-extrabold" style="color: #0D3B66; font-family: 'Poppins', sans-serif;">
                    {{ stat.value }}
                  </p>
                  <p class="text-xs text-slate-450 font-bold" style="font-family: 'Inter', sans-serif;">
                    {{ stat.label }}
                  </p>
                </div>
              </div>
            }
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- Active Courses List -->
            <div class="lg:col-span-2 space-y-6">
              <div class="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div class="flex items-center gap-2 px-6 py-4 border-b border-slate-100">
                  <svg class="w-5 h-5" style="color: #0D3B66;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <h2 class="font-bold text-slate-800" style="font-family: 'Poppins', sans-serif;">
                    Cursos a cargo
                  </h2>
                </div>
                
                <div class="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                  @for (course of courses(); track course.name) {
                    <div class="p-5 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col justify-between">
                      <div>
                        <h3 class="font-bold text-slate-700 text-sm mb-4 truncate">{{ course.name }}</h3>
                        <p class="text-xs text-slate-450 font-semibold flex justify-between mb-2">
                          <span>Estudiantes:</span>
                          <span class="text-slate-700">{{ course.students }}</span>
                        </p>
                        <p class="text-xs text-slate-455 font-semibold flex justify-between mb-2">
                          <span>Tareas activas:</span>
                          <span class="text-slate-700">{{ course.activeTasks }}</span>
                        </p>
                      </div>
                      
                      <button
                        [routerLink]="'/teacher/activities'"
                        class="w-full text-center py-2 bg-white border border-slate-200 hover:border-slate-350 hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-700 transition-all mt-4 cursor-pointer"
                      >
                        Gestionar Curso
                      </button>
                    </div>
                  }
                </div>
              </div>

              <!-- Upcoming / pending evaluation queue -->
              <div class="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div class="flex items-center gap-2 px-6 py-4 border-b border-slate-100">
                  <svg class="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <h2 class="font-bold text-slate-800" style="font-family: 'Poppins', sans-serif;">
                    Entregas pendientes de evaluar
                  </h2>
                </div>
                
                <div class="divide-y divide-slate-150">
                  @for (sub of pendingGrading(); track sub.id) {
                    <div
                      [routerLink]="['/teacher/evaluate', sub.id]"
                      class="flex items-center justify-between p-5 cursor-pointer hover:bg-slate-50 transition-colors"
                    >
                      <div class="flex items-start gap-4">
                        <div class="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center flex-shrink-0">
                          <svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <div class="min-w-0">
                          <p class="text-sm font-bold text-slate-750 truncate">
                            {{ getTaskTitle(sub.taskId) }}
                          </p>
                          <p class="text-xs text-slate-450 mt-0.5">
                            Alumno: <strong>{{ sub.studentName }}</strong> · Materia: {{ getTaskSubject(sub.taskId) }}
                          </p>
                        </div>
                      </div>
                      
                      <div class="flex items-center gap-3">
                        <span class="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-amber-50 text-amber-600 border border-amber-200">
                          Revisar
                        </span>
                        <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  } @empty {
                    <div class="p-12 text-center">
                      <div class="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-3 border border-emerald-100">
                        <svg class="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <p class="font-bold text-slate-800 text-sm">¡Excelente profesor Carlos!</p>
                      <p class="text-xs text-slate-400 mt-1">No tienes entregas pendientes de evaluar en este momento.</p>
                    </div>
                  }
                </div>
              </div>
            </div>

            <!-- Right block (Create task CTA & Actions) -->
            <div class="space-y-6">
              <!-- Create Task Quick Action -->
              <div class="bg-white rounded-3xl p-6 text-center border border-slate-100 shadow-sm">
                <h3 class="font-bold text-slate-800 mb-4" style="font-family: 'Poppins', sans-serif;">
                  Acciones del Docente
                </h3>
                
                <button
                  [routerLink]="'/teacher/create-task'"
                  class="w-full py-3.5 rounded-2xl font-bold shadow-xl transition-all duration-200 flex items-center justify-center gap-2 text-white cursor-pointer"
                  style="background-color: #0D3B66;"
                  onmouseenter="this.style.backgroundColor='#081F3F'"
                  onmouseleave="this.style.backgroundColor='#0D3B66'"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                  Crear Nueva Tarea
                </button>
                
                <button
                  [routerLink]="'/teacher/activities'"
                  class="w-full py-3.5 rounded-2xl font-bold border border-slate-200 hover:border-slate-350 hover:bg-slate-50 transition-all duration-200 flex items-center justify-center gap-2 text-slate-700 mt-3 cursor-pointer"
                >
                  <svg class="w-5 h-5 text-slate-550" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2" />
                  </svg>
                  Ver Mis Actividades
                </button>
              </div>

              <!-- Quick Course Statistics summary -->
              <div class="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
                <h3 class="font-bold text-slate-800 mb-4" style="font-family: 'Poppins', sans-serif;">
                  Métricas de Calificaciones
                </h3>
                <div class="space-y-4 text-xs font-semibold text-slate-500">
                  <div class="flex justify-between">
                    <span>Promedio de entregas:</span>
                    <span class="text-slate-800">84.6%</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Promedio del curso:</span>
                    <span class="text-emerald-600 font-bold">89.5 / 100</span>
                  </div>
                  <div class="flex justify-between">
                    <span>Mayor calificación:</span>
                    <span class="text-slate-800 font-bold">95 / 100</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  `
})
export class TeacherDashboard {
  private router = inject(Router);
  authService = inject(AuthService);
  taskService = inject(TaskService);

  teacherName = computed(() => {
    const user = this.authService.currentUser();
    return user ? user.name.split(' ').slice(1).join(' ') : 'Docente';
  });

  stats = computed(() => {
    const pendingGradingCount = this.pendingGrading().length;
    const totalTasks = this.taskService.tasks().filter(t => t.teacherName.toLowerCase().includes('carlos')).length;

    return [
      { label: 'Total Alumnos', value: 83, icon: 'users', color: '#3498DB', bg: '#D1ECF1' },
      { label: 'Tareas Creadas', value: totalTasks, icon: 'tasks', color: '#FFC300', bg: '#FFF8E1' },
      { label: 'Pendientes de Nota', value: pendingGradingCount, icon: 'graded', color: '#E74C3C', bg: '#F8D7DA' }
    ];
  });

  courses = signal([
    { name: 'Programación I', students: 28, activeTasks: 2, submissions: 15 },
    { name: 'Estructuras de Datos', students: 24, activeTasks: 1, submissions: 8 },
    { name: 'Bases de Datos', students: 31, activeTasks: 2, submissions: 22 }
  ]);

  pendingGrading = computed(() => {
    // Filter student submissions that are not graded or reviewed (simulating Carlos' class tasks '2', '6', '7')
    return this.taskService.submissions()
      .filter(s => s.status === 'submitted' || s.status === 'reviewed');
  });

  getTaskTitle(taskId: string): string {
    const task = this.taskService.getTask(taskId);
    return task ? task.title : 'Actividad académica';
  }

  getTaskSubject(taskId: string): string {
    const task = this.taskService.getTask(taskId);
    return task ? task.subject : 'Materia';
  }
}
