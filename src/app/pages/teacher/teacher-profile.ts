import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeacherSidebar } from '../../components/layout/teacher-sidebar';
import { TopBar } from '../../components/layout/top-bar';
import { AuthService } from '../../services/auth.service';
import { ConfirmationModal } from '../../components/ui/confirmation-modal';

@Component({
  selector: 'app-teacher-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, TeacherSidebar, TopBar, ConfirmationModal],
  template: `
    <div class="flex min-h-screen" style="background-color: #F4F6F8;">
      <app-teacher-sidebar></app-teacher-sidebar>

      <div class="flex-1 ml-64 flex flex-col min-h-screen">
        <app-top-bar [title]="'Perfil del Docente'"></app-top-bar>

        <main class="flex-1 p-6 overflow-y-auto">
          <!-- Profile Card -->
          <div class="max-w-2xl bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100">
            
            <div class="flex items-center gap-5 mb-8">
              <div class="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center font-extrabold text-2xl text-slate-700" style="background-color: #FFC300;">
                {{ authService.currentUser()?.name?.charAt(6) || 'D' }}
              </div>
              <div>
                <h2 class="text-xl font-bold text-slate-800" style="font-family: 'Poppins', sans-serif;">
                  {{ authService.currentUser()?.name }}
                </h2>
                <p class="text-xs text-slate-400 capitalize">Docente / Catedrático Principal</p>
              </div>
            </div>

            <!-- Form -->
            <form (submit)="onSave($event)" class="space-y-6">
              <!-- Name (Editable) -->
              <div>
                <label class="block text-sm font-semibold text-slate-600 mb-1.5">Nombre Completo</label>
                <div class="relative">
                  <input
                    type="text"
                    name="nameInput"
                    [(ngModel)]="nameInput"
                    [disabled]="!isEditing()"
                    required
                    class="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:border-slate-400 focus:bg-white transition-all text-slate-800 disabled:opacity-60 disabled:cursor-not-allowed"
                  />
                  <svg class="w-5 h-5 absolute left-3.5 top-3.5 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>

              <!-- Email (Read Only) -->
              <div>
                <label class="block text-sm font-semibold text-slate-600 mb-1.5">Correo Electrónico (Solo Lectura)</label>
                <div class="relative">
                  <input
                    type="email"
                    [value]="authService.currentUser()?.email"
                    disabled
                    class="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm text-slate-400 cursor-not-allowed"
                  />
                  <svg class="w-5 h-5 absolute left-3.5 top-3.5 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.206" />
                  </svg>
                </div>
              </div>

              <!-- Active courses list (Read only) -->
              <div>
                <label class="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2.5">Materias a Cargo</label>
                <div class="flex flex-wrap gap-2">
                  @for (course of courseBadges(); track course) {
                    <span class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200">
                      {{ course }}
                    </span>
                  }
                </div>
              </div>

              <div class="h-px bg-slate-100 my-6"></div>

              <!-- Action buttons -->
              <div class="flex justify-end gap-3">
                @if (!isEditing()) {
                  <button
                    type="button"
                    (click)="startEditing()"
                    class="px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center gap-2 cursor-pointer text-white"
                    style="background-color: #0D3B66;"
                    onmouseenter="this.style.backgroundColor='#081F3F'"
                    onmouseleave="this.style.backgroundColor='#0D3B66'"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                    Editar Perfil
                  </button>
                } @else {
                  <button
                    type="button"
                    (click)="cancelEditing()"
                    class="px-6 py-2.5 rounded-xl text-sm font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition-all cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    class="px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center gap-2 cursor-pointer text-white"
                    style="background-color: #2ECC71;"
                    onmouseenter="this.style.backgroundColor='#27AE60'"
                    onmouseleave="this.style.backgroundColor='#2ECC71'"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Guardar Cambios
                  </button>
                }
              </div>
            </form>
          </div>
        </main>
      </div>

      <!-- Success modal -->
      <app-confirmation-modal
        [isOpen]="isModalOpen()"
        [type]="'success'"
        [title]="'¡Perfil Actualizado!'"
        [message]="'Tus cambios de perfil se guardaron correctamente.'"
        (close)="isModalOpen.set(false)"
      ></app-confirmation-modal>
    </div>
  `
})
export class TeacherProfile {
  authService = inject(AuthService);

  isEditing = signal<boolean>(false);
  nameInput = '';
  isModalOpen = signal<boolean>(false);

  constructor() {
    const user = this.authService.currentUser();
    if (user) {
      this.nameInput = user.name;
    }
  }

  courseBadges = computed(() => {
    const courses = this.authService.currentUser()?.courses;
    return courses ? courses.split(',') : [];
  });

  startEditing() {
    this.isEditing.set(true);
  }

  cancelEditing() {
    this.isEditing.set(false);
    const user = this.authService.currentUser();
    if (user) {
      this.nameInput = user.name;
    }
  }

  onSave(event: Event) {
    event.preventDefault();
    if (!this.nameInput.trim()) return;

    const user = this.authService.currentUser();
    if (user) {
      const updatedUser = { ...user, name: this.nameInput };
      this.authService.currentUser.set(updatedUser);
      localStorage.setItem('edutech_user', JSON.stringify(updatedUser));
      
      this.isEditing.set(false);
      this.isModalOpen.set(true);
    }
  }
}
