import { Component, inject, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentSidebar } from '../../components/layout/student-sidebar';
import { TopBar } from '../../components/layout/top-bar';
import { TaskService } from '../../services/task.service';
import { Task, TaskStatus } from '../../models/types';

@Component({
  selector: 'app-student-tasks',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, StudentSidebar, TopBar],
  template: `
    <div class="flex min-h-screen" style="background-color: #F4F6F8;">
      <app-student-sidebar></app-student-sidebar>

      <div class="flex-1 ml-64 flex flex-col min-h-screen">
        <app-top-bar [title]="'Mis Tareas Academicas'"></app-top-bar>

        <main class="flex-1 p-6 overflow-y-auto">
          <!-- Filters row -->
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <!-- Filter Pills -->
            <div class="flex flex-wrap gap-2">
              @for (f of filterOptions; track f.id) {
                <button
                  (click)="setFilter(f.id)"
                  class="px-4 py-2 rounded-full text-xs font-bold border transition-all duration-200 cursor-pointer"
                  [class.bg-white]="activeFilter() !== f.id"
                  [class.border-slate-200]="activeFilter() !== f.id"
                  [class.text-slate-500]="activeFilter() !== f.id"
                  [class.hover:bg-slate-50]="activeFilter() !== f.id"
                  [style.background-color]="activeFilter() === f.id ? '#FFC300' : ''"
                  [style.border-color]="activeFilter() === f.id ? '#FFC300' : ''"
                  [style.color]="activeFilter() === f.id ? '#0D3B66' : ''"
                >
                  {{ f.label }}
                </button>
              }
            </div>

            <!-- Search input -->
            <div class="relative w-full md:w-72">
              <input
                type="text"
                placeholder="Buscar tareas por título..."
                [(ngModel)]="searchQuery"
                class="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-slate-400 text-slate-800"
              />
              <svg class="w-4.5 h-4.5 absolute left-3.5 top-3 text-slate-400" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <!-- Tasks list -->
          <div class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div class="divide-y divide-slate-100">
              @for (task of filteredTasks(); track task.id) {
                <div
                  [routerLink]="['/student/tasks', task.id]"
                  class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 cursor-pointer hover:bg-slate-50 transition-colors duration-200"
                >
                  <div class="flex items-start gap-4">
                    <div class="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center flex-shrink-0" style="background-color: #EEF4FF;">
                      <svg class="w-5h-5 text-slate-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <div class="min-w-0">
                      <p class="text-base font-bold text-slate-800 tracking-tight" style="font-family: 'Inter', sans-serif;">
                        {{ task.title }}
                      </p>
                      <p class="text-xs text-slate-400 mt-0.5" style="font-family: 'Inter', sans-serif;">
                        {{ task.subject }} · Dictado por {{ task.teacherName }}
                      </p>
                      <p class="text-sm text-slate-500 mt-2 line-clamp-2 max-w-xl">
                        {{ task.description }}
                      </p>
                    </div>
                  </div>

                  <div class="flex items-center justify-between sm:justify-end gap-6 border-t border-slate-50 sm:border-0 pt-4 sm:pt-0">
                    <div class="text-left sm:text-right">
                      <!-- Badge -->
                      <span
                        class="inline-flex px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border"
                        [style.background-color]="getBadgeBg(task.status)"
                        [style.border-color]="getBadgeBorder(task.status)"
                        [style.color]="getBadgeColor(task.status)"
                      >
                        {{ getBadgeText(task.status) }}
                      </span>
                      
                      <!-- Due date descriptor -->
                      <p class="text-xs text-slate-400 mt-1.5 font-medium">
                        Límite: {{ task.dueDate }}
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
                    <svg class="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p class="font-bold text-slate-800 text-lg">No se encontraron tareas</p>
                  <p class="text-sm text-slate-400 mt-1">Prueba a buscar con otro término o cambia el filtro activo.</p>
                </div>
              }
            </div>
          </div>
        </main>
      </div>
    </div>
  `
})
export class StudentTasks {
  taskService = inject(TaskService);

  searchQuery = '';
  activeFilter = signal<'all' | TaskStatus>('all');

  filterOptions: { id: 'all' | TaskStatus; label: string }[] = [
    { id: 'all', label: 'Todas las tareas' },
    { id: 'pending', label: 'Pendientes' },
    { id: 'submitted', label: 'Entregadas' },
    { id: 'graded', label: 'Calificadas' },
    { id: 'overdue', label: 'Vencidas' }
  ];

  filteredTasks = computed(() => {
    let list = this.taskService.tasks();
    const query = this.searchQuery.toLowerCase().trim();
    const filter = this.activeFilter();

    if (filter !== 'all') {
      list = list.filter(t => t.status === filter);
    }

    if (query) {
      list = list.filter(t => t.title.toLowerCase().includes(query) || t.subject.toLowerCase().includes(query));
    }

    // Sort by due date (soonest first)
    return [...list].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  });

  setFilter(filter: 'all' | TaskStatus) {
    this.activeFilter.set(filter);
  }

  getBadgeBg(status: TaskStatus): string {
    if (status === 'graded') return '#D4EDDA';
    if (status === 'submitted') return '#EEF4FF';
    if (status === 'overdue') return '#F8D7DA';
    return '#FFF8E1';
  }

  getBadgeBorder(status: TaskStatus): string {
    if (status === 'graded') return '#C3E6CB';
    if (status === 'submitted') return '#D0E1FD';
    if (status === 'overdue') return '#F5C6CB';
    return '#FFEBAA';
  }

  getBadgeColor(status: TaskStatus): string {
    if (status === 'graded') return '#155724';
    if (status === 'submitted') return '#1E40AF';
    if (status === 'overdue') return '#721C24';
    return '#856404';
  }

  getBadgeText(status: TaskStatus): string {
    if (status === 'graded') return 'Calificada';
    if (status === 'submitted') return 'Entregada';
    if (status === 'overdue') return 'Vencida';
    return 'Pendiente';
  }
}
