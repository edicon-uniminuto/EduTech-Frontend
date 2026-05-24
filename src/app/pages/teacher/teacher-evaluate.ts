import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeacherSidebar } from '../../components/layout/teacher-sidebar';
import { TopBar } from '../../components/layout/top-bar';
import { TaskService } from '../../services/task.service';
import { NotificationService } from '../../services/notification.service';
import { Task, StudentSubmission } from '../../models/types';
import { ConfirmationModal } from '../../components/ui/confirmation-modal';

@Component({
  selector: 'app-teacher-evaluate',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, TeacherSidebar, TopBar, ConfirmationModal],
  template: `
    <div class="flex min-h-screen" style="background-color: #F4F6F8;">
      <app-teacher-sidebar></app-teacher-sidebar>

      <div class="flex-1 ml-64 flex flex-col min-h-screen">
        <app-top-bar [title]="'Evaluar Tarea'"></app-top-bar>

        <main class="flex-1 p-6 overflow-y-auto" *ngIf="submission()">
          <!-- Back Link -->
          <div class="mb-6">
            <button
              [routerLink]="['/teacher/submissions', submission()!.taskId]"
              class="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-700 transition-colors cursor-pointer"
            >
              <svg class="w-4.5 h-4.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Volver al listado de entregas
            </button>
          </div>

          <!-- Main Layout Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- Left Info Block (Student Submission Details) -->
            <div class="lg:col-span-2 space-y-6">
              <!-- Detail Card -->
              <div class="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100">
                <span class="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider bg-slate-50 text-slate-500 border border-slate-200">
                  {{ getTaskSubject(submission()!.taskId) }}
                </span>
                
                <h1 class="text-2xl font-extrabold text-slate-800 mt-4 tracking-tight" style="font-family: 'Poppins', sans-serif;">
                  {{ getTaskTitle(submission()!.taskId) }}
                </h1>
                <p class="text-xs text-slate-400 mt-1">
                  Estudiante evaluado: <strong>{{ submission()!.studentName }}</strong> · Enviado el: {{ submission()!.submittedDate }}
                </p>

                <div class="h-px bg-slate-100 my-6"></div>

                <!-- Attached Homework Document -->
                <h3 class="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Archivo Entregado</h3>
                <div class="flex items-center justify-between p-3.5 rounded-2xl border border-slate-100 bg-slate-50 max-w-md">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center border border-emerald-100 text-xs font-bold text-emerald-600">
                      ZIP
                    </div>
                    <div class="min-w-0">
                      <p class="text-xs font-bold text-slate-700 truncate">{{ submission()!.fileName || 'entrega_tarea.zip' }}</p>
                      <p class="text-[10px] text-slate-400">Clic para descargar y revisar código</p>
                    </div>
                  </div>
                  <button class="p-2 text-slate-400 hover:text-slate-650 rounded-lg hover:bg-slate-100 transition-colors">
                    <svg class="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </button>
                </div>

                <!-- Comment from Student -->
                @if (submission()!.comment) {
                  <div class="h-px bg-slate-100 my-6"></div>
                  <h3 class="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2.5">Comentarios del Alumno</h3>
                  <div class="p-4 rounded-2xl border border-slate-100 bg-slate-50 text-slate-600 text-sm italic">
                    "{{ submission()!.comment }}"
                  </div>
                }
              </div>
            </div>

            <!-- Right Grading Form Block -->
            <div>
              <div class="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                <h3 class="font-bold text-slate-800 mb-6" style="font-family: 'Poppins', sans-serif;">Formulario de Evaluación</h3>
                
                <form (submit)="onSubmit($event)" class="space-y-5">
                  <!-- Grade Input (0 to 100) -->
                  <div>
                    <label class="block text-sm font-semibold text-slate-600 mb-1.5">Nota Final (0 - 100)</label>
                    <div class="relative">
                      <input
                        type="number"
                        name="grade"
                        [(ngModel)]="grade"
                        required
                        min="0"
                        max="100"
                        placeholder="Nota"
                        class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:border-slate-450 focus:bg-white text-slate-800 font-bold"
                      />
                      <span class="absolute right-4 top-3 text-xs font-semibold text-slate-400">/ 100 pts</span>
                    </div>
                  </div>

                  <!-- Feedback textarea -->
                  <div>
                    <label class="block text-sm font-semibold text-slate-600 mb-1.5">Retroalimentación / Comentarios</label>
                    <textarea
                      name="feedback"
                      [(ngModel)]="feedback"
                      required
                      placeholder="Escribe una retroalimentación detallada sobre los puntos fuertes y aspectos a mejorar del trabajo del alumno..."
                      rows="6"
                      class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:border-slate-450 focus:bg-white text-slate-800 leading-relaxed"
                    ></textarea>
                  </div>

                  <div class="h-px bg-slate-50 my-4"></div>

                  <!-- Save Button -->
                  <button
                    type="submit"
                    [disabled]="isLoading() || grade === undefined || grade === null"
                    class="w-full py-3.5 rounded-2xl font-bold shadow-xl transition-all duration-200 flex items-center justify-center gap-2 text-white cursor-pointer"
                    style="background-color: #2ECC71;"
                    onmouseenter="this.style.backgroundColor='#27AE60'"
                    onmouseleave="this.style.backgroundColor='#2ECC71'"
                  >
                    @if (isLoading()) {
                      <span>Registrando nota...</span>
                    } @else {
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Registrar Evaluación</span>
                    }
                  </button>
                </form>
              </div>
            </div>
          </div>
        </main>
      </div>

      <!-- Success modal -->
      <app-confirmation-modal
        [isOpen]="isModalOpen()"
        [type]="'success'"
        [title]="'¡Tarea Calificada!'"
        [message]="'La nota y la retroalimentación se han enviado al estudiante.'"
        (close)="redirect()"
      ></app-confirmation-modal>
    </div>
  `
})
export class TeacherEvaluate implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  taskService = inject(TaskService);
  notificationService = inject(NotificationService);

  submission = signal<StudentSubmission | null>(null);
  
  grade?: number;
  feedback = '';
  
  isLoading = signal<boolean>(false);
  isModalOpen = signal<boolean>(false);

  ngOnInit() {
    const subId = this.route.snapshot.paramMap.get('id');
    if (subId) {
      const foundSub = this.taskService.submissions().find(s => s.id === subId);
      if (foundSub) {
        this.submission.set(foundSub);
        if (foundSub.grade !== undefined) {
          this.grade = foundSub.grade;
        }
        if (foundSub.feedback) {
          this.feedback = foundSub.feedback;
        }
      } else {
        this.router.navigate(['/teacher/dashboard']);
      }
    }
  }

  getTaskTitle(taskId: string): string {
    const task = this.taskService.getTask(taskId);
    return task ? task.title : 'Actividad';
  }

  getTaskSubject(taskId: string): string {
    const task = this.taskService.getTask(taskId);
    return task ? task.subject : 'Materia';
  }

  onSubmit(event: Event) {
    event.preventDefault();
    if (this.grade === undefined || this.grade === null || !this.feedback || !this.submission()) return;

    this.isLoading.set(true);

    this.taskService.evaluateSubmission(this.submission()!.id, this.grade, this.feedback).subscribe({
      next: (sub) => {
        // Send a notification to the student (id = 1)
        this.notificationService.addNotification(
          sub.studentId,
          'graded',
          'Tarea calificada',
          `Tu tarea "${this.getTaskTitle(sub.taskId)}" fue calificada con ${sub.grade}/100`,
          sub.taskId
        ).subscribe();

        this.isLoading.set(false);
        this.isModalOpen.set(true);
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }

  redirect() {
    this.isModalOpen.set(false);
    this.router.navigate(['/teacher/submissions', this.submission()!.taskId]);
  }
}
