import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StudentSidebar } from '../../components/layout/student-sidebar';
import { TopBar } from '../../components/layout/top-bar';
import { TaskService } from '../../services/task.service';
import { StudentSubmission, Task } from '../../models/types';

@Component({
  selector: 'app-student-submissions',
  standalone: true,
  imports: [CommonModule, RouterLink, StudentSidebar, TopBar],
  template: `
    <div class="flex min-h-screen" style="background-color: #F4F6F8;">
      <app-student-sidebar></app-student-sidebar>

      <div class="flex-1 ml-64 flex flex-col min-h-screen">
        <app-top-bar [title]="'Mis Entregas Subidas'"></app-top-bar>

        <main class="flex-1 p-6 overflow-y-auto">
          <!-- Submissions list -->
          <div class="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div class="divide-y divide-slate-100">
              @for (sub of studentSubs(); track sub.id) {
                <div
                  [routerLink]="['/student/tasks', sub.taskId]"
                  class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 cursor-pointer hover:bg-slate-50 transition-colors duration-200"
                >
                  <div class="flex items-start gap-4">
                    <div class="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center flex-shrink-0">
                      <svg class="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div class="min-w-0">
                      <p class="text-base font-bold text-slate-800 tracking-tight" style="font-family: 'Inter', sans-serif;">
                        {{ getTaskTitle(sub.taskId) }}
                      </p>
                      <p class="text-xs text-slate-400 mt-0.5">
                        {{ getTaskSubject(sub.taskId) }} · Archivo: <strong>{{ sub.fileName || 'entrega.pdf' }}</strong>
                      </p>
                      @if (sub.comment) {
                        <p class="text-xs text-slate-400 italic mt-2">
                          "{{ sub.comment }}"
                        </p>
                      }
                    </div>
                  </div>

                  <div class="flex items-center justify-between sm:justify-end gap-6 border-t border-slate-50 sm:border-0 pt-4 sm:pt-0">
                    <div class="text-left sm:text-right">
                      <!-- Status badge -->
                      <span
                        class="inline-flex px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border"
                        [style.background-color]="getBadgeBg(sub.status)"
                        [style.border-color]="getBadgeBorder(sub.status)"
                        [style.color]="getBadgeColor(sub.status)"
                      >
                        {{ getBadgeText(sub.status) }}
                      </span>
                      
                      <p class="text-xs text-slate-450 mt-1.5 font-bold" *ngIf="sub.grade !== undefined && sub.grade !== null">
                        Nota: {{ sub.grade }} / 100
                      </p>
                      <p class="text-xs text-slate-400 mt-1.5" *ngIf="sub.grade === undefined || sub.grade === null">
                        Entregado el: {{ sub.submittedDate }}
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
                      <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                    </svg>
                  </div>
                  <p class="font-bold text-slate-800 text-lg">No has subido entregas aún</p>
                  <p class="text-sm text-slate-400 mt-1">Cuando subas tu primera entrega aparecerá en este listado.</p>
                </div>
              }
            </div>
          </div>
        </main>
      </div>
    </div>
  `
})
export class StudentSubmissions {
  taskService = inject(TaskService);

  studentSubs = computed(() => {
    // Filter student submissions (simulating student id = 1)
    return this.taskService.submissions().filter(s => s.studentId === '1');
  });

  getTaskTitle(taskId: string): string {
    const task = this.taskService.getTask(taskId);
    return task ? task.title : 'Tarea cargada';
  }

  getTaskSubject(taskId: string): string {
    const task = this.taskService.getTask(taskId);
    return task ? task.subject : 'Materia';
  }

  getBadgeBg(status: StudentSubmission['status']): string {
    if (status === 'graded') return '#D4EDDA';
    if (status === 'reviewed') return '#FFF8E1';
    return '#EEF4FF';
  }

  getBadgeBorder(status: StudentSubmission['status']): string {
    if (status === 'graded') return '#C3E6CB';
    if (status === 'reviewed') return '#FFEBAA';
    return '#D0E1FD';
  }

  getBadgeColor(status: StudentSubmission['status']): string {
    if (status === 'graded') return '#155724';
    if (status === 'reviewed') return '#856404';
    return '#1E40AF';
  }

  getBadgeText(status: StudentSubmission['status']): string {
    if (status === 'graded') return 'Calificada';
    if (status === 'reviewed') return 'Revisada';
    return 'Entregada';
  }
}
