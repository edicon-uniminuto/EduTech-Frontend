import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StudentSidebar } from '../../components/layout/student-sidebar';
import { TopBar } from '../../components/layout/top-bar';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/types';

@Component({
  selector: 'app-student-feedback',
  standalone: true,
  imports: [CommonModule, RouterLink, StudentSidebar, TopBar],
  template: `
    <div class="flex min-h-screen" style="background-color: #F4F6F8;">
      <app-student-sidebar></app-student-sidebar>

      <div class="flex-1 ml-64 flex flex-col min-h-screen">
        <app-top-bar [title]="'Retroalimentaciones'"></app-top-bar>

        <main class="flex-1 p-6 overflow-y-auto">
          <!-- Feedbacks List -->
          <div class="space-y-6">
            @for (task of gradedTasks(); track task.id) {
              <div
                [routerLink]="['/student/tasks', task.id]"
                class="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 cursor-pointer hover:shadow-md transition-all duration-200"
              >
                <!-- Subject Header -->
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100 text-sm">
                      📖
                    </div>
                    <div>
                      <span class="text-xs font-bold px-2.5 py-0.5 rounded-full uppercase bg-slate-50 text-slate-500 border border-slate-200">
                        {{ task.subject }}
                      </span>
                      <h2 class="text-lg font-bold text-slate-800 mt-1" style="font-family: 'Poppins', sans-serif;">
                        {{ task.title }}
                      </h2>
                    </div>
                  </div>
                  
                  <!-- Grade view -->
                  <div class="flex items-baseline gap-1.5 flex-shrink-0">
                    <span class="text-3xl font-extrabold text-emerald-600">{{ task.grade }}</span>
                    <span class="text-xs text-slate-400">/ 100 pts</span>
                  </div>
                </div>

                <div class="h-px bg-slate-50 my-4"></div>

                <!-- Teacher Feedback -->
                <div class="p-4 rounded-2xl border border-slate-100 bg-slate-50">
                  <div class="flex items-center gap-2 mb-2">
                    <div class="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center font-bold text-[10px] text-slate-700">
                      {{ task.teacherName.charAt(0) }}
                    </div>
                    <span class="text-xs font-bold text-slate-600">{{ task.teacherName }}</span>
                    <span class="text-[10px] text-slate-400">Evaluador</span>
                  </div>
                  <p class="text-sm text-slate-600 leading-relaxed font-medium italic">
                    "{{ task.feedback }}"
                  </p>
                </div>
              </div>
            } @empty {
              <div class="bg-white rounded-3xl p-12 text-center shadow-sm border border-slate-100">
                <div class="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
                  <svg class="w-8 h-8 text-slate-450" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <p class="font-bold text-slate-800 text-lg">No hay retroalimentaciones disponibles</p>
                <p class="text-sm text-slate-400 mt-1">Una vez que tus profesores califiquen tus tareas entregadas, aparecerán aquí.</p>
              </div>
            }
          </div>
        </main>
      </div>
    </div>
  `
})
export class StudentFeedback {
  taskService = inject(TaskService);

  gradedTasks = computed(() => {
    return this.taskService.tasks().filter(t => t.status === 'graded');
  });
}
