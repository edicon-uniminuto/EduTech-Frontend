import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-student-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <aside class="flex flex-col h-screen w-64 fixed left-0 top-0 z-20" style="background-color: #0D3B66;">
      <!-- Logo -->
      <div class="flex items-center gap-3 px-6 py-5 border-b border-white/10">
        <div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background-color: #FFC300;">
          <!-- BookOpen SVG -->
          <svg class="w-5 h-5" style="color: #0D3B66;" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
        <div>
          <span class="text-white font-bold text-lg tracking-tight" style="font-family: 'Poppins', sans-serif;">
            EduTech
          </span>
          <p class="text-xs" style="color: #A0A4A8;">Plataforma Educativa</p>
        </div>
      </div>

      <!-- User info -->
      <div class="px-6 py-4 border-b border-white/10">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-slate-800" style="background-color: #FFC300;">
            {{ authService.currentUser()?.name?.charAt(0) || 'E' }}
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-white text-sm font-medium truncate" style="font-family: 'Inter', sans-serif;">
              {{ authService.currentUser()?.name || 'Estudiante' }}
            </p>
            <p class="text-xs truncate" style="color: #A0A4A8;">Estudiante</p>
          </div>
        </div>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 px-3 py-4 overflow-y-auto">
        <ul class="space-y-1">
          @for (item of navItems; track item.path) {
            <li>
              <a
                [routerLink]="item.path"
                routerLinkActive="active-nav"
                [routerLinkActiveOptions]="{ exact: item.exact }"
                #rla="routerLinkActive"
                class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 text-slate-300 hover:bg-white/10 hover:text-white"
                [style.background-color]="rla.isActive ? '#FFC300' : 'transparent'"
                [style.color]="rla.isActive ? '#0D3B66' : ''"
                [style.font-weight]="rla.isActive ? '600' : '400'"
              >
                <!-- Render Icon dynamically via innerHTML or direct conditional template -->
                @if (item.icon === 'home') {
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                } @else if (item.icon === 'tasks') {
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                } @else if (item.icon === 'upload') {
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                } @else if (item.icon === 'feedback') {
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                } @else if (item.icon === 'messages') {
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                } @else if (item.icon === 'bell') {
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                } @else if (item.icon === 'user') {
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                }
                {{ item.label }}
              </a>
            </li>
          }
        </ul>
      </nav>

      <!-- Logout -->
      <div class="px-3 py-4 border-t border-white/10">
        <button
          (click)="handleLogout()"
          class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 text-slate-300 hover:bg-rose-500/20 hover:text-rose-400"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Cerrar sesión
        </button>
      </div>
    </aside>
  `
})
export class StudentSidebar {
  authService = inject(AuthService);
  private router = inject(Router);

  navItems = [
    { label: 'Inicio', icon: 'home', path: '/student/dashboard', exact: true },
    { label: 'Mis Tareas', icon: 'tasks', path: '/student/tasks', exact: false },
    { label: 'Entregas', icon: 'upload', path: '/student/submissions', exact: false },
    { label: 'Retroalimentación', icon: 'feedback', path: '/student/feedback', exact: false },
    { label: 'Mensajes', icon: 'messages', path: '/student/messages', exact: false },
    { label: 'Notificaciones', icon: 'bell', path: '/student/notifications', exact: false },
    { label: 'Perfil', icon: 'user', path: '/student/profile', exact: false }
  ];

  handleLogout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
