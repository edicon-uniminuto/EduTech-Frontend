import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeacherSidebar } from '../../components/layout/teacher-sidebar';
import { TopBar } from '../../components/layout/top-bar';
import { TaskService } from '../../services/task.service';
import { NotificationService } from '../../services/notification.service';
import { ConfirmationModal } from '../../components/ui/confirmation-modal';

@Component({
  selector: 'app-teacher-create-task',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, TeacherSidebar, TopBar, ConfirmationModal],
  template: `
    <div class="flex min-h-screen" style="background-color: #F4F6F8;">
      <app-teacher-sidebar></app-teacher-sidebar>

      <div class="flex-1 ml-64 flex flex-col min-h-screen">
        <app-top-bar [title]="'Crear Nueva Tarea'"></app-top-bar>

        <main class="flex-1 p-6 overflow-y-auto">
          <!-- Back Link -->
          <div class="mb-6">
            <button
              [routerLink]="'/teacher/dashboard'"
              class="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-700 transition-colors cursor-pointer"
            >
              <svg class="w-4.5 h-4.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Volver al inicio
            </button>
          </div>

          <!-- Create Task Form Container -->
          <div class="max-w-2xl bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100">
            <form (submit)="onSubmit($event)" class="space-y-6">
              
              <!-- Subject / Course Selection -->
              <div>
                <label class="block text-sm font-semibold text-slate-600 mb-1.5">Asignatura / Curso</label>
                <select
                  name="subject"
                  [(ngModel)]="subject"
                  required
                  class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:border-slate-400 focus:bg-white text-slate-800"
                >
                  <option value="" disabled>Selecciona una asignatura</option>
                  @for (course of courses; track course) {
                    <option [value]="course">{{ course }}</option>
                  }
                </select>
              </div>

              <!-- Title -->
              <div>
                <label class="block text-sm font-semibold text-slate-600 mb-1.5">Título de la Tarea</label>
                <input
                  type="text"
                  name="title"
                  [(ngModel)]="title"
                  required
                  placeholder="Ej. Taller de Algoritmos"
                  class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:border-slate-400 focus:bg-white text-slate-800"
                />
              </div>

              <!-- Description -->
              <div>
                <label class="block text-sm font-semibold text-slate-600 mb-1.5">Descripción de la Actividad</label>
                <textarea
                  name="description"
                  [(ngModel)]="description"
                  required
                  placeholder="Detalla las instrucciones de la tarea, requerimientos y rúbrica de evaluación..."
                  rows="6"
                  class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:border-slate-400 focus:bg-white text-slate-800"
                ></textarea>
              </div>

              <!-- Due Date -->
              <div>
                <label class="block text-sm font-semibold text-slate-600 mb-1.5">Fecha Límite de Entrega</label>
                <input
                  type="date"
                  name="dueDate"
                  [(ngModel)]="dueDate"
                  required
                  class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:border-slate-400 focus:bg-white text-slate-800"
                />
              </div>

              <!-- Attachment Select File (Mock) -->
              <div>
                <label class="block text-sm font-semibold text-slate-600 mb-2">Material de Apoyo (Opcional)</label>
                
                @if (attachmentName()) {
                  <div class="flex items-center justify-between p-3 rounded-2xl border border-slate-100 bg-slate-50 max-w-md">
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center border border-amber-100 text-xs font-bold text-amber-600">
                        PDF
                      </div>
                      <span class="text-xs font-bold text-slate-700 truncate">{{ attachmentName() }}</span>
                    </div>
                    <button
                      type="button"
                      (click)="removeAttachment()"
                      class="p-1 text-slate-450 hover:text-rose-500 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      <svg class="w-5 h-5 text-rose-500" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                } @else {
                  <div
                    (click)="triggerFileSelect()"
                    class="border border-slate-200 hover:border-slate-350 bg-slate-50 hover:bg-white rounded-2xl p-4 flex items-center gap-3 cursor-pointer transition-all duration-200 max-w-sm"
                  >
                    <input
                      type="file"
                      id="attachmentInput"
                      class="hidden"
                      (change)="onFileSelected($event)"
                    />
                    <div class="w-8 h-8 rounded-lg bg-slate-200 flex items-center justify-center text-slate-500">
                      📎
                    </div>
                    <span class="text-xs font-bold text-slate-700">Adjuntar guía o instrucciones en PDF</span>
                  </div>
                }
              </div>

              <div class="h-px bg-slate-100 my-6"></div>

              <!-- Submit button -->
              <button
                type="submit"
                [disabled]="isLoading()"
                class="w-full py-4 rounded-2xl font-bold shadow-xl transition-all duration-200 flex items-center justify-center gap-2 text-white cursor-pointer"
                style="background-color: #0D3B66;"
                onmouseenter="this.style.backgroundColor='#081F3F'"
                onmouseleave="this.style.backgroundColor='#0D3B66'"
              >
                @if (isLoading()) {
                  <span>Publicando actividad académica...</span>
                } @else {
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Publicar Tarea</span>
                }
              </button>
            </form>
          </div>
        </main>
      </div>

      <!-- Success modal -->
      <app-confirmation-modal
        [isOpen]="isModalOpen()"
        [type]="'success'"
        [title]="'¡Tarea Creada!'"
        [message]="'La tarea se publicó en el tablón de actividades con éxito.'"
        (close)="redirect()"
      ></app-confirmation-modal>
    </div>
  `
})
export class TeacherCreateTask {
  private router = inject(Router);
  taskService = inject(TaskService);
  notificationService = inject(NotificationService);

  subject = '';
  title = '';
  description = '';
  dueDate = '';
  attachmentName = signal<string>('');
  
  isLoading = signal<boolean>(false);
  isModalOpen = signal<boolean>(false);

  courses = [
    'Programación I',
    'Estructuras de Datos',
    'Bases de Datos'
  ];

  triggerFileSelect() {
    const input = document.getElementById('attachmentInput') as HTMLInputElement;
    if (input) input.click();
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.attachmentName.set(input.files[0].name);
    }
  }

  removeAttachment() {
    this.attachmentName.set('');
  }

  onSubmit(event: Event) {
    event.preventDefault();
    if (!this.subject || !this.title || !this.description || !this.dueDate) return;

    this.isLoading.set(true);

    this.taskService.createTask({
      title: this.title,
      subject: this.subject,
      description: this.description,
      dueDate: this.dueDate,
      status: 'pending',
      teacherName: 'Prof. Carlos Rodríguez',
      attachments: this.attachmentName() || undefined,
      maxGrade: 100
    }).subscribe({
      next: (task) => {
        // Send a notification to the student María (id = 1)
        this.notificationService.addNotification(
          '1', // Student ID
          'new_task',
          'Nueva tarea publicada',
          `Prof. Carlos publicó "${task.title}" en ${task.subject}`,
          task.id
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
    this.router.navigate(['/teacher/activities']);
  }
}
