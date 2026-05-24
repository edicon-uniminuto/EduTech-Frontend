import { Component, Input, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-top-bar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <header class="flex items-center justify-between px-8 py-4 bg-white border-b border-slate-100 sticky top-0 z-10">
      <div class="flex items-center gap-4">
        <h2 class="text-xl font-bold text-slate-800" style="font-family: 'Poppins', sans-serif;">
          {{ title }}
        </h2>
        
        <!-- API Connection Status Badge -->
        @if (authService.isMockMode()) {
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-600 border border-amber-200 shadow-sm animate-pulse">
            <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            Usando Datos Locales
          </span>
        } @else {
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600 border border-emerald-200 shadow-sm">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Conectado a Spring Boot
          </span>
        }
      </div>

      <div class="flex items-center gap-4">
        <!-- Search bar -->
        <div class="relative w-64 hidden md:block">
          <input
            type="text"
            placeholder="Buscar..."
            class="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-slate-300 focus:bg-white transition-all text-slate-700"
          />
          <svg class="w-4 h-4 absolute left-3.5 top-3 text-slate-400" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <!-- Notification Bell -->
        <a [routerLink]="notificationsUrl" class="relative p-2 text-slate-500 hover:bg-slate-50 rounded-xl transition-all cursor-pointer">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          @if (unreadCount() > 0) {
            <span class="absolute top-1 right-1 w-5 h-5 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
              {{ unreadCount() }}
            </span>
          }
        </a>

        <!-- User profile link -->
        <div class="h-8 w-px bg-slate-200"></div>
        <a [routerLink]="profileUrl" class="flex items-center gap-3 cursor-pointer">
          <div class="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center font-bold text-sm text-slate-700">
            {{ authService.currentUser()?.name?.charAt(0) || 'U' }}
          </div>
          <span class="text-sm font-medium text-slate-700 hidden sm:inline">{{ authService.currentUser()?.name }}</span>
        </a>
      </div>
    </header>
  `
})
export class TopBar {
  @Input() title: string = 'Dashboard';

  authService = inject(AuthService);
  notificationService = inject(NotificationService);
  private router = inject(Router);

  get notificationsUrl() {
    return this.authService.selectedRole() === 'student' ? '/student/notifications' : '/teacher/notifications';
  }

  get profileUrl() {
    return this.authService.selectedRole() === 'student' ? '/student/profile' : '/teacher/profile';
  }

  unreadCount() {
    return this.notificationService.notifications().filter(n => !n.isRead).length;
  }
}
