import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StudentSidebar } from '../../components/layout/student-sidebar';
import { TopBar } from '../../components/layout/top-bar';
import { TaskService } from '../../services/task.service';
import { Task, StudentSubmission } from '../../models/types';

@Component({
  selector: 'app-student-task-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, StudentSidebar, TopBar],
  template: `
    <div class="flex min-h-screen" style="background-color: #F4F6F8;">
      <app-student-sidebar></app-student-sidebar>

      <div class="flex-1 ml-64 flex flex-col min-h-screen">
        <app-top-bar [title]="'Detalle de la Tarea'"></app-top-bar>

        <main class="flex-1 p-6 overflow-y-auto" *ngIf="task()">
          <!-- Header Bar with Back Link -->
          <div class="flex items-center justify-between mb-6">
            <button
              [routerLink]="'/student/tasks'"
              class="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-700 transition-colors cursor-pointer"
            >
              <svg class="w-4.5 h-4.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Volver a mis tareas
            </button>
            
            <span
              class="inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border"
              [style.background-color]="getBadgeBg(task()!.status)"
              [style.border-color]="getBadgeBorder(task()!.status)"
              [style.color]="getBadgeColor(task()!.status)"
            >
              {{ getBadgeText(task()!.status) }}
            </span>
          </div>

          <!-- Detail Card -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- Left Info Block -->
            <div class="lg:col-span-2 space-y-6">
              <div class="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100">
                <span class="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider bg-slate-50 text-slate-500 border border-slate-200">
                  {{ task()!.subject }}
                </span>
                
                <h1 class="text-3xl font-extrabold text-slate-800 mt-4 tracking-tight" style="font-family: 'Poppins', sans-serif;">
                  {{ task()!.title }}
                </h1>
                
                <p class="text-xs text-slate-400 mt-1">
                  Publicado por {{ task()!.teacherName }} · Nota máxima: {{ task()!.maxGrade }} pts
                </p>
                
                <div class="h-px bg-slate-100 my-6"></div>
                
                <h3 class="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Descripción de la Actividad</h3>
                <p class="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                  {{ task()!.description }}
                </p>

                <!-- Attachments section -->
                @if (task()!.attachments) {
                  <div class="h-px bg-slate-100 my-6"></div>
                  <h3 class="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Material Adjunto</h3>
                  <div class="flex items-center justify-between p-3 rounded-2xl border border-slate-100 bg-slate-50 max-w-md">
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center border border-amber-100">
                        <span class="text-xs font-bold text-amber-600">PDF</span>
                      </div>
                      <div class="min-w-0">
                        <p class="text-xs font-bold text-slate-700 truncate">{{ task()!.attachments }}</p>
                        <p class="text-[10px] text-slate-400">Guía de estudio adjunta</p>
                      </div>
                    </div>
                    <button class="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    </button>
                  </div>
                }
              </div>

              <!-- Grading details if graded -->
              @if (task()!.status === 'graded') {
                <div class="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100" style="background-color: #F4FBF7; border-color: #D5F3E4;">
                  <div class="flex items-center gap-3 mb-4">
                    <div class="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                      <svg class="w-5 h-5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                    <div>
                      <h3 class="font-bold text-emerald-800" style="font-family: 'Poppins', sans-serif;">Calificación y Retroalimentación</h3>
                      <p class="text-[10px] text-emerald-600">Evaluado por {{ task()!.teacherName }}</p>
                    </div>
                  </div>
                  
                  <div class="flex items-baseline gap-1.5 mb-3">
                    <span class="text-4xl font-extrabold text-emerald-800">{{ task()!.grade }}</span>
                    <span class="text-sm text-emerald-600">/ {{ task()!.maxGrade }} pts</span>
                  </div>
                  
                  <p class="text-sm text-emerald-700 leading-relaxed font-medium whitespace-pre-line bg-white/50 rounded-2xl p-4 border border-emerald-100">
                    "{{ task()!.feedback }}"
                  </p>
                </div>
              }
            </div>

            <!-- Right Detail Meta Card -->
            <div class="space-y-6">
              <!-- Task Metadata (dates, status) -->
              <div class="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                <h3 class="font-bold text-slate-800 mb-4" style="font-family: 'Poppins', sans-serif;">Resumen de la Actividad</h3>
                
                <div class="space-y-4 text-sm">
                  <!-- Due date info -->
                  <div class="flex justify-between items-center">
                    <span class="text-slate-400">Fecha de entrega:</span>
                    <span class="font-semibold text-slate-700">{{ task()!.dueDate }}</span>
                  </div>
                  
                  <!-- Remaining/Overdue Info -->
                  <div class="flex justify-between items-center" *ngIf="task()!.status === 'pending' || task()!.status === 'overdue'">
                    <span class="text-slate-400">Tiempo restante:</span>
                    <span class="font-bold" [style.color]="getDaysColor(task()!.dueDate)">
                      {{ getDaysText(task()!.dueDate) }}
                    </span>
                  </div>

                  <!-- Submitted Date Info -->
                  <div class="flex justify-between items-center" *ngIf="task()!.submittedDate">
                    <span class="text-slate-400">Entregado el:</span>
                    <span class="font-semibold text-slate-700">{{ task()!.submittedDate }}</span>
                  </div>

                  <div class="h-px bg-slate-100 my-4"></div>

                  <!-- CTA Submit button -->
                  @if (task()!.status === 'pending' || task()!.status === 'overdue') {
                    <button
                      [routerLink]="['/student/tasks', task()!.id, 'submit']"
                      class="w-full py-3.5 rounded-2xl font-bold shadow-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer text-white"
                      style="background-color: #0D3B66;"
                      onmouseenter="this.style.backgroundColor='#081F3F'"
                      onmouseleave="this.style.backgroundColor='#0D3B66'"
                    >
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                      </svg>
                      Subir Entrega
                    </button>
                  } @else {
                    <!-- View submission summary if submitted -->
                    <div class="p-4 rounded-2xl border border-slate-100 bg-slate-50" *ngIf="submission()">
                      <div class="flex items-center gap-2.5 mb-2.5">
                        <svg class="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span class="text-xs font-bold text-slate-600 truncate">{{ submission()!.fileName || 'entrega_completada.pdf' }}</span>
                      </div>
                      <p class="text-xs text-slate-400 italic" *ngIf="submission()!.comment">
                        "{{ submission()!.comment }}"
                      </p>
                    </div>
                  }
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  `
})
export class StudentTaskDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  taskService = inject(TaskService);

  task = signal<Task | null>(null);
  submission = signal<StudentSubmission | null>(null);

  ngOnInit() {
    const taskId = this.route.snapshot.paramMap.get('id');
    if (taskId) {
      const foundTask = this.taskService.getTask(taskId);
      if (foundTask) {
        this.task.set(foundTask);
        
        // Find student submission for this task (simulating student id = 1)
        const sub = this.taskService.submissions().find(s => s.taskId === taskId && s.studentId === '1');
        if (sub) {
          this.submission.set(sub);
        }
      } else {
        this.router.navigate(['/student/tasks']);
      }
    }
  }

  getBadgeBg(status: Task['status']): string {
    if (status === 'graded') return '#D4EDDA';
    if (status === 'submitted') return '#EEF4FF';
    if (status === 'overdue') return '#F8D7DA';
    return '#FFF8E1';
  }

  getBadgeBorder(status: Task['status']): string {
    if (status === 'graded') return '#C3E6CB';
    if (status === 'submitted') return '#D0E1FD';
    if (status === 'overdue') return '#F5C6CB';
    return '#FFEBAA';
  }

  getBadgeColor(status: Task['status']): string {
    if (status === 'graded') return '#155724';
    if (status === 'submitted') return '#1E40AF';
    if (status === 'overdue') return '#721C24';
    return '#856404';
  }

  getBadgeText(status: Task['status']): string {
    if (status === 'graded') return 'Calificada';
    if (status === 'submitted') return 'Entregada';
    if (status === 'overdue') return 'Vencida';
    return 'Pendiente';
  }

  getDaysColor(dueDate: string): string {
    const days = this.calculateDays(dueDate);
    return days <= 2 ? '#E74C3C' : days <= 5 ? '#FFC300' : '#A0A4A8';
  }

  getDaysText(dueDate: string): string {
    const days = this.calculateDays(dueDate);
    return days <= 0 ? 'Vence hoy' : `${days}d restantes`;
  }

  private calculateDays(dateStr: string): number {
    const due = new Date(dateStr);
    const now = new Date('2026-05-23'); // Simulated base time
    const diff = due.getTime() - now.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }
}
