import { Component, inject, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeacherSidebar } from '../../components/layout/teacher-sidebar';
import { TopBar } from '../../components/layout/top-bar';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/types';

@Component({
  selector: 'app-teacher-activities',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, TeacherSidebar, TopBar],
  template: `
    <div class="flex min-h-screen" style="background-color: #F4F6F8;">
      <app-teacher-sidebar></app-teacher-sidebar>

      <div class="flex-1 ml-64 flex flex-col min-h-screen">
        <app-top-bar [title]="'Gestión de Actividades'"></app-top-bar>

        <main class="flex-1 p-6 overflow-y-auto">
          <!-- Filters row -->
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <!-- Search bar -->
            <div class="relative w-full md:w-72">
              <input
                type="text"
                placeholder="Buscar actividades por título..."
                [(ngModel)]="searchQuery"
                class="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-slate-400 text-slate-800"
              />
              <svg class="w-4.5 h-4.5 absolute left-3.5 top-3 text-slate-400" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            <!-- Create CTA button -->
            <button
              [routerLink]="'/teacher/create-task'"
              class="px-5 py-2.5 rounded-xl font-bold shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 text-white cursor-pointer"
              style="background-color: #0D3B66;"
              onmouseenter="this.style.backgroundColor='#081F3F'"
              onmouseleave="this.style.backgroundColor='#0D3B66'"
            >
              <svg class="w-4.5 h-4.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Crear Actividad
            </button>
          </div>

          <!-- Activities list -->
          <div class="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div class="divide-y divide-slate-100">
              @for (task of filteredActivities(); track task.id) {
                <div
                  [routerLink]="['/teacher/submissions', task.id]"
                  class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 cursor-pointer hover:bg-slate-50 transition-colors duration-200"
                >
                  <div class="flex items-start gap-4">
                    <div class="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center flex-shrink-0" style="background-color: #EEF4FF;">
                      <svg class="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <div class="min-w-0">
                      <p class="text-base font-bold text-slate-800 tracking-tight" style="font-family: 'Inter', sans-serif;">
                        {{ task.title }}
                      </p>
                      <p class="text-xs text-slate-400 mt-0.5" style="font-family: 'Inter', sans-serif;">
                        {{ task.subject }} · Fecha límite: {{ task.dueDate }}
                      </p>
                      <p class="text-sm text-slate-500 mt-2 line-clamp-2 max-w-xl">
                        {{ task.description }}
                      </p>
                    </div>
                  </div>

                  <div class="flex items-center justify-between sm:justify-end gap-6 border-t border-slate-50 sm:border-0 pt-4 sm:pt-0 flex-shrink-0">
                    <div class="text-left sm:text-right">
                      <p class="text-xs font-bold text-slate-700">
                        {{ getSubmissionsCount(task.id) }} entregas recibidas
                      </p>
                      <p class="text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-wider">
                        Ver Entregas
                      </p>
                    </div>
                    <svg class="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              } @empty {
                <div class="p-12 text-center">
                  <div class="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
                    <svg class="w-8 h-8 text-slate-450" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
                    </svg>
                  </div>
                  <p class="font-bold text-slate-800 text-lg">No tienes actividades publicadas</p>
                  <p class="text-sm text-slate-400 mt-1">Haz clic en "Crear Actividad" para publicar la primera tarea para tus asignaturas.</p>
                </div>
              }
            </div>
          </div>
        </main>
      </div>
    </div>
  `
})
export class TeacherActivities {
  taskService = inject(TaskService);

  searchQuery = '';

  filteredActivities = computed(() => {
    // Filter activities created by Carlos Rodríguez (the simulated teacher)
    let list = this.taskService.tasks().filter(t => t.teacherName.toLowerCase().includes('carlos'));
    const query = this.searchQuery.toLowerCase().trim();

    if (query) {
      list = list.filter(t => t.title.toLowerCase().includes(query) || t.subject.toLowerCase().includes(query));
    }

    return [...list].sort((a, b) => b.dueDate.localeCompare(a.dueDate));
  });

  getSubmissionsCount(taskId: string): number {
    return this.taskService.submissions().filter(s => s.taskId === taskId).length;
  }
}
