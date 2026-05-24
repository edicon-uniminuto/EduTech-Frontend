import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TeacherSidebar } from '../../components/layout/teacher-sidebar';
import { TopBar } from '../../components/layout/top-bar';
import { TaskService } from '../../services/task.service';
import { Task, StudentSubmission } from '../../models/types';

@Component({
  selector: 'app-teacher-submissions',
  standalone: true,
  imports: [CommonModule, RouterLink, TeacherSidebar, TopBar],
  template: `
    <div class="flex min-h-screen" style="background-color: #F4F6F8;">
      <app-teacher-sidebar></app-teacher-sidebar>

      <div class="flex-1 ml-64 flex flex-col min-h-screen">
        <app-top-bar [title]="'Entregas de Estudiantes'"></app-top-bar>

        <main class="flex-1 p-6 overflow-y-auto" *ngIf="task()">
          <!-- Header Bar with Back Link -->
          <div class="mb-6">
            <button
              [routerLink]="'/teacher/activities'"
              class="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-700 transition-colors cursor-pointer"
            >
              <svg class="w-4.5 h-4.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Volver a mis actividades
            </button>
          </div>

          <!-- Task overview header card -->
          <div class="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 mb-6">
            <span class="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider bg-slate-50 text-slate-500 border border-slate-200">
              {{ task()!.subject }}
            </span>
            <h1 class="text-2xl font-extrabold text-slate-800 mt-3 tracking-tight" style="font-family: 'Poppins', sans-serif;">
              {{ task()!.title }}
            </h1>
            <p class="text-xs text-slate-400 mt-1">
              Fecha límite: {{ task()!.dueDate }} · Entregas recibidas: {{ submissions().length }}
            </p>
          </div>

          <!-- Submissions list -->
          <div class="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div class="divide-y divide-slate-100">
              @for (sub of submissions(); track sub.id) {
                <div
                  [routerLink]="['/teacher/evaluate', sub.id]"
                  class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 cursor-pointer hover:bg-slate-50 transition-colors duration-200"
                >
                  <div class="flex items-start gap-4">
                    <div class="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0">
                      <svg class="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div>
                      <p class="text-base font-bold text-slate-800 tracking-tight" style="font-family: 'Inter', sans-serif;">
                        {{ sub.studentName }}
                      </p>
                      <p class="text-xs text-slate-400 mt-0.5">
                        Archivo: <strong>{{ sub.fileName || 'entrega.zip' }}</strong> · Enviado el: {{ sub.submittedDate }}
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
                      <!-- Badge -->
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
                    </div>
                    
                    <button
                      [routerLink]="['/teacher/evaluate', sub.id]"
                      class="px-4 py-2 bg-slate-50 border border-slate-200 hover:border-slate-350 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-700 transition-all cursor-pointer"
                    >
                      {{ sub.status === 'graded' ? 'Re-calificar' : 'Evaluar' }}
                    </button>
                  </div>
                </div>
              } @empty {
                <div class="p-12 text-center">
                  <div class="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
                    <svg class="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <p class="font-bold text-slate-800 text-lg">No hay entregas registradas</p>
                  <p class="text-sm text-slate-400 mt-1">Ningún alumno ha enviado su entrega para esta tarea hasta el momento.</p>
                </div>
              }
            </div>
          </div>
        </main>
      </div>
    </div>
  `
})
export class TeacherSubmissions implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  taskService = inject(TaskService);

  task = signal<Task | null>(null);
  submissions = signal<StudentSubmission[]>([]);

  ngOnInit() {
    const taskId = this.route.snapshot.paramMap.get('id');
    if (taskId) {
      const foundTask = this.taskService.getTask(taskId);
      if (foundTask) {
        this.task.set(foundTask);
        
        // Load submissions for this task
        const taskSubs = this.taskService.submissions().filter(s => s.taskId === taskId);
        this.submissions.set(taskSubs);
      } else {
        this.router.navigate(['/teacher/activities']);
      }
    }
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
