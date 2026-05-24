import { Component, inject, computed, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TeacherSidebar } from '../../components/layout/teacher-sidebar';
import { TopBar } from '../../components/layout/top-bar';
import { NotificationService } from '../../services/notification.service';
import { Notification } from '../../models/types';

@Component({
  selector: 'app-teacher-notifications',
  standalone: true,
  imports: [CommonModule, RouterLink, TeacherSidebar, TopBar],
  template: `
    <div class="flex min-h-screen" style="background-color: #F4F6F8;">
      <app-teacher-sidebar></app-teacher-sidebar>

      <div class="flex-1 ml-64 flex flex-col min-h-screen">
        <app-top-bar [title]="'Notificaciones de Docente'"></app-top-bar>

        <main class="flex-1 p-6 overflow-y-auto">
          <!-- Notification controls -->
          <div class="flex justify-between items-center mb-6" *ngIf="notifications().length > 0">
            <button
              (click)="markAllAsRead()"
              class="text-xs font-bold hover:underline"
              style="color: #0D3B66;"
            >
              Marcar todas como leídas
            </button>
            <button
              (click)="clearAll()"
              class="text-xs font-bold hover:underline text-rose-500 hover:text-rose-600"
            >
              Limpiar bandeja
            </button>
          </div>

          <!-- Notifications list -->
          <div class="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div class="divide-y divide-slate-100">
              @for (notif of notifications(); track notif.id) {
                <div
                  (click)="markAsRead(notif)"
                  class="flex items-start gap-4 p-5 cursor-pointer hover:bg-slate-50 transition-colors duration-200"
                  [class.bg-blue-50/20]="!notif.isRead"
                >
                  <div
                    class="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    [style.background-color]="getNotifBg(notif.type)"
                  >
                    @if (notif.type === 'submission') {
                      <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    } @else if (notif.type === 'new_message') {
                      <svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                    } @else {
                      <svg class="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                      </svg>
                    }
                  </div>
                  
                  <div class="flex-1 min-w-0">
                    <div class="flex items-baseline justify-between mb-1">
                      <p class="text-sm font-bold text-slate-800" style="font-family: 'Inter', sans-serif;">
                        {{ notif.title }}
                      </p>
                      <span class="text-[10px] text-slate-400 font-medium">
                        {{ formatTime(notif.timestamp) }}
                      </span>
                    </div>
                    <p class="text-xs text-slate-500 leading-relaxed mb-2">
                      {{ notif.description }}
                    </p>
                    
                    @if (notif.taskId) {
                      <a
                        [routerLink]="['/teacher/submissions', notif.taskId]"
                        class="inline-flex items-center gap-1 text-[11px] font-bold hover:underline"
                        style="color: #0D3B66;"
                      >
                        Ver entregas de la tarea
                        <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </a>
                    }
                  </div>

                  <!-- Actions column -->
                  <div class="flex items-center gap-2 flex-shrink-0 self-center">
                    @if (!notif.isRead) {
                      <span class="w-2 h-2 rounded-full bg-amber-400"></span>
                    }
                    <button
                      (click)="deleteNotification(notif.id, $event)"
                      class="p-1 text-slate-350 hover:text-rose-500 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                    >
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              } @empty {
                <div class="p-12 text-center">
                  <div class="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
                    <svg class="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                  </div>
                  <p class="font-bold text-slate-800 text-lg">Bandeja vacía</p>
                  <p class="text-sm text-slate-400 mt-1">Recibirás alertas en tiempo real cuando tus alumnos realicen entregas de tareas.</p>
                </div>
              }
            </div>
          </div>
        </main>
      </div>
    </div>
  `
})
export class TeacherNotifications implements OnInit {
  notificationService = inject(NotificationService);

  notifications = computed(() => {
    // Filter teacher notifications (id = 2)
    return this.notificationService.notifications().filter(n => n.recipientId === '2');
  });

  ngOnInit() {
    this.notificationService.loadNotifications('2', 'teacher').subscribe();
  }

  markAsRead(notif: Notification) {
    if (!notif.isRead) {
      this.notificationService.markAsRead(notif.id).subscribe();
    }
  }

  markAllAsRead() {
    this.notificationService.markAllAsRead().subscribe();
  }

  deleteNotification(id: string, event: Event) {
    event.stopPropagation();
    this.notificationService.deleteNotification(id).subscribe();
  }

  clearAll() {
    this.notificationService.clearAll().subscribe();
  }

  getNotifBg(type: string): string {
    if (type === 'submission') return '#EEF4FF';
    if (type === 'new_message') return '#FFF8E1';
    return '#F4F6F8';
  }

  formatTime(dateStr: string): string {
    if (!dateStr) return '';
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('es-CO', { day: '2-digit', month: 'short' }) + ' ' + 
             date.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return '';
    }
  }
}
