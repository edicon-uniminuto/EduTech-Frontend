import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentSidebar } from '../../components/layout/student-sidebar';
import { TopBar } from '../../components/layout/top-bar';
import { TaskService } from '../../services/task.service';
import { NotificationService } from '../../services/notification.service';
import { Task } from '../../models/types';

@Component({
  selector: 'app-student-submit-task',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, StudentSidebar, TopBar],
  template: `
    <div class="flex min-h-screen" style="background-color: #F4F6F8;">
      <app-student-sidebar></app-student-sidebar>

      <div class="flex-1 ml-64 flex flex-col min-h-screen">
        <app-top-bar [title]="'Subir Entrega'"></app-top-bar>

        <main class="flex-1 p-6 overflow-y-auto" *ngIf="task()">
          <!-- Header Bar with Back Link -->
          <div class="flex items-center justify-between mb-6">
            <button
              [routerLink]="['/student/tasks', task()!.id]"
              class="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-700 transition-colors cursor-pointer"
            >
              <svg class="w-4.5 h-4.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Volver al detalle
            </button>
          </div>

          <!-- Main Layout -->
          <div class="max-w-2xl bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100">
            @if (isSubmitted()) {
              <!-- Success State -->
              <div class="text-center py-8">
                <div class="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-100 animate-bounce">
                  <svg class="w-10 h-10 text-emerald-500" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 class="text-2xl font-extrabold text-slate-800 mb-3" style="font-family: 'Poppins', sans-serif;">
                  ¡Tarea Entregada Exitosamente!
                </h2>
                <p class="text-slate-500 text-sm mb-8 max-w-md mx-auto leading-relaxed">
                  Tu entrega <strong>{{ uploadedFileName() }}</strong> se registró correctamente. Tu profesor ya puede ver tu archivo y calificarlo.
                </p>
                <button
                  [routerLink]="'/student/tasks'"
                  class="px-8 py-3 rounded-2xl font-bold shadow-xl transition-all duration-200 text-white"
                  style="background-color: #0D3B66;"
                  onmouseenter="this.style.backgroundColor='#081F3F'"
                  onmouseleave="this.style.backgroundColor='#0D3B66'"
                >
                  Volver a mis tareas
                </button>
              </div>
            } @else {
              <!-- Form State -->
              <span class="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider bg-slate-50 text-slate-500 border border-slate-200">
                {{ task()!.subject }}
              </span>
              
              <h1 class="text-2xl font-extrabold text-slate-800 mt-3 tracking-tight" style="font-family: 'Poppins', sans-serif;">
                {{ task()!.title }}
              </h1>
              <p class="text-xs text-slate-400 mt-1 mb-8">
                Fecha límite de entrega: {{ task()!.dueDate }}
              </p>

              <form (submit)="onSubmit($event)" class="space-y-6">
                <!-- Drop file area -->
                <div>
                  <label class="block text-sm font-semibold text-slate-600 mb-2">Archivo de la Entrega</label>
                  
                  @if (uploadedFileName()) {
                    <div class="flex items-center justify-between p-4 rounded-2xl border border-emerald-100 bg-emerald-50/50">
                      <div class="flex items-center gap-3">
                        <div class="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center border border-emerald-200">
                          <svg class="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <div class="min-w-0">
                          <p class="text-xs font-bold text-slate-700 truncate">{{ uploadedFileName() }}</p>
                          <p class="text-[10px] text-slate-400">Archivo listo para enviar</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        (click)="removeFile()"
                        class="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
                      >
                        <svg class="w-5 h-5 text-rose-500" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  } @else {
                    <div
                      (click)="triggerFileSelect()"
                      class="border-2 border-dashed border-slate-200 hover:border-amber-400 bg-slate-50 hover:bg-white rounded-3xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 group"
                    >
                      <input
                        type="file"
                        id="fileInput"
                        class="hidden"
                        (change)="onFileSelected($event)"
                      />
                      
                      <div class="w-14 h-14 bg-slate-100 group-hover:scale-110 group-hover:bg-amber-50 rounded-2xl flex items-center justify-center transition-all duration-300 mb-4 border border-slate-150">
                        <svg class="w-6 h-6 text-slate-400 group-hover:text-amber-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                      </div>
                      <p class="text-sm font-bold text-slate-700">Arrastra tu archivo aquí o haz clic para buscar</p>
                      <p class="text-xs text-slate-400 mt-1">Soporta formatos PDF, ZIP, RAR, DOCX (Max 10MB)</p>
                    </div>
                  }
                </div>

                <!-- Comments area -->
                <div>
                  <label class="block text-sm font-semibold text-slate-600 mb-2">Comentarios para el Profesor</label>
                  <textarea
                    name="comment"
                    [(ngModel)]="comment"
                    placeholder="Escribe una aclaración, dudas o detalles del archivo entregado..."
                    rows="4"
                    class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:border-slate-400 focus:bg-white transition-all text-slate-800"
                  ></textarea>
                </div>

                <!-- Action Button -->
                <button
                  type="submit"
                  [disabled]="!uploadedFileName() || isLoading()"
                  class="w-full py-4 rounded-2xl font-bold shadow-xl transition-all duration-200 flex items-center justify-center gap-2 text-white"
                  [style.background-color]="uploadedFileName() ? '#0D3B66' : '#cbd5e1'"
                  [style.cursor]="uploadedFileName() ? 'pointer' : 'not-allowed'"
                  onmouseenter="if(this.style.cursor!=='not-allowed')this.style.backgroundColor='#081F3F'"
                  onmouseleave="if(this.style.cursor!=='not-allowed')this.style.backgroundColor='#0D3B66'"
                >
                  @if (isLoading()) {
                    <span>Registrando entrega...</span>
                  } @else {
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2" />
                    </svg>
                    <span>Enviar Entrega</span>
                  }
                </button>
              </form>
            }
          </div>
        </main>
      </div>
    </div>
  `
})
export class StudentSubmitTask implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  taskService = inject(TaskService);
  notificationService = inject(NotificationService);

  task = signal<Task | null>(null);
  comment = '';
  uploadedFileName = signal<string>('');
  isSubmitted = signal<boolean>(false);
  isLoading = signal<boolean>(false);

  ngOnInit() {
    const taskId = this.route.snapshot.paramMap.get('id');
    if (taskId) {
      const foundTask = this.taskService.getTask(taskId);
      if (foundTask && (foundTask.status === 'pending' || foundTask.status === 'overdue')) {
        this.task.set(foundTask);
      } else {
        this.router.navigate(['/student/tasks']);
      }
    }
  }

  triggerFileSelect() {
    const input = document.getElementById('fileInput') as HTMLInputElement;
    if (input) input.click();
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.uploadedFileName.set(input.files[0].name);
    }
  }

  removeFile() {
    this.uploadedFileName.set('');
  }

  onSubmit(event: Event) {
    event.preventDefault();
    if (!this.uploadedFileName() || !this.task()) return;

    this.isLoading.set(true);

    // Call submit task (mock student id = 1, name = María García)
    this.taskService.submitTask(
      this.task()!.id,
      '1',
      'María García',
      this.uploadedFileName(),
      this.comment
    ).subscribe({
      next: (sub) => {
        // Send a notification to the teacherCarlos (id = 2)
        this.notificationService.addNotification(
          '2',
          'submission',
          'Nueva entrega recibida',
          `María García entregó la tarea "${this.task()!.title}" en ${this.task()!.subject}`,
          this.task()!.id
        ).subscribe();

        this.isLoading.set(false);
        this.isSubmitted.set(true);
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }
}
