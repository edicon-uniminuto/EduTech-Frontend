import { Component, inject, signal, computed } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StudentSidebar } from '../../components/layout/student-sidebar';
import { TopBar } from '../../components/layout/top-bar';
import { TaskService } from '../../services/task.service';
import { NotificationService } from '../../services/notification.service';
import { AuthService } from '../../services/auth.service';
import { Task, Notification } from '../../models/types';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, StudentSidebar, TopBar],
  template: `
    <div class="flex min-h-screen" style="background-color: #F4F6F8;">
      <app-student-sidebar></app-student-sidebar>
      
      <div class="flex-1 ml-64 flex flex-col min-h-screen">
        <app-top-bar [title]="'¡Hola, ' + studentFirstName() + '!'"></app-top-bar>

        <main class="flex-1 p-6 overflow-y-auto">
          <!-- Stats row -->
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            @for (stat of stats(); track stat.label) {
              <div
                (click)="navigateTo('/student/tasks')"
                class="bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4 cursor-pointer hover:shadow-md transition-all duration-200"
              >
                <div
                  class="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  [style.background-color]="stat.bg"
                >
                  <!-- Render icon conditional -->
                  @if (stat.icon === 'tasks') {
                    <svg class="w-5 h-5" [style.color]="stat.color" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                  } @else if (stat.icon === 'upload') {
                    <svg class="w-5 h-5" [style.color]="stat.color" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  } @else if (stat.icon === 'alert') {
                    <svg class="w-5 h-5" [style.color]="stat.color" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                  } @else {
                    <svg class="w-5 h-5" [style.color]="stat.color" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                  }
                </div>
                <div>
                  <p class="text-2xl font-bold" style="color: #0D3B66; font-family: 'Poppins', sans-serif;">
                    {{ stat.value }}
                  </p>
                  <p class="text-xs" style="color: #A0A4A8; font-family: 'Inter', sans-serif;">
                    {{ stat.label }}
                  </p>
                </div>
              </div>
            }
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- Left Grid Items (Tasks & Course Progress) -->
            <div class="lg:col-span-2 space-y-6">
              <!-- Pending tasks checklist -->
              <div class="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-100">
                <div class="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                  <div class="flex items-center gap-2">
                    <svg class="w-5 h-5" style="color: #0D3B66;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                    </svg>
                    <h2 class="font-bold text-slate-800" style="font-family: 'Poppins', sans-serif;">
                      Tareas próximas a vencer
                    </h2>
                  </div>
                  <button
                    [routerLink]="'/student/tasks'"
                    class="flex items-center gap-1 text-xs font-bold hover:underline"
                    style="color: #FFC300;"
                  >
                    Ver todas
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
                
                <div class="divide-y divide-slate-100">
                  @for (task of upcomingTasks(); track task.id) {
                    <div
                      [routerLink]="['/student/tasks', task.id]"
                      class="flex items-center gap-4 px-6 py-4 cursor-pointer hover:bg-slate-50 transition-colors duration-200"
                    >
                      <div class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style="background-color: #EEF4FF;">
                        <svg class="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                      </div>
                      <div class="flex-1 min-w-0">
                        <p class="text-sm font-semibold truncate text-slate-800" style="font-family: 'Inter', sans-serif;">
                          {{ task.title }}
                        </p>
                        <p class="text-xs text-slate-400" style="font-family: 'Inter', sans-serif;">
                          {{ task.subject }} · {{ task.teacherName }}
                        </p>
                      </div>
                      <div class="text-right flex-shrink-0">
                        <span class="inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-yellow-50 text-yellow-600 border border-yellow-200">
                          Pendiente
                        </span>
                        <p
                          class="text-xs mt-1 font-semibold"
                          [style.color]="getDaysColor(task.dueDate)"
                        >
                          {{ getDaysText(task.dueDate) }}
                        </p>
                      </div>
                      <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  } @empty {
                    <div class="px-6 py-10 text-center">
                      <div class="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-3 border border-emerald-100">
                        <svg class="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <p class="font-bold text-slate-800" style="font-family: 'Inter', sans-serif;">
                        ¡Estás al día!
                      </p>
                      <p class="text-xs text-slate-400 mt-1">No tienes tareas pendientes</p>
                    </div>
                  }
                </div>
              </div>

              <!-- Course Progress Cards -->
              <div class="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-100">
                <div class="flex items-center gap-2 px-6 py-4 border-b border-slate-100">
                  <svg class="w-5 h-5" style="color: #0D3B66;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  <h2 class="font-bold text-slate-800" style="font-family: 'Poppins', sans-serif;">
                    Progreso por materia
                  </h2>
                </div>
                <div class="p-6 space-y-5">
                  @for (prog of progressList(); track prog.subject) {
                    <div class="flex items-center gap-3">
                      <div class="flex-1">
                        <div class="flex justify-between mb-1.5">
                          <span class="text-xs font-semibold text-slate-700" style="font-family: 'Inter', sans-serif;">
                            {{ prog.subject }}
                          </span>
                          <span class="text-xs text-slate-400" style="font-family: 'Inter', sans-serif;">
                            {{ prog.completed }}/{{ prog.total }} completadas
                          </span>
                        </div>
                        <div class="h-2 rounded-full overflow-hidden bg-slate-100">
                          <div
                            class="h-full rounded-full transition-all duration-500"
                            [style.width.%]="prog.pct"
                            [style.background-color]="prog.pct >= 80 ? '#2ECC71' : prog.pct >= 50 ? '#FFC300' : '#E74C3C'"
                          ></div>
                        </div>
                      </div>
                      <span class="text-xs font-bold w-10 text-right text-slate-700" style="font-family: 'Inter', sans-serif;">
                        {{ prog.pct }}%
                      </span>
                    </div>
                  }
                </div>
              </div>
            </div>

            <!-- Right Column Grid Items (General Progress & Calendar) -->
            <div class="space-y-6">
              <!-- Radial/Circular Overall progress -->
              <div class="bg-white rounded-2xl shadow-sm p-6 text-center border border-slate-100">
                <h3 class="font-bold text-slate-800 mb-4" style="font-family: 'Poppins', sans-serif;">
                  Progreso General
                </h3>
                <div class="relative flex items-center justify-center h-40">
                  <!-- Circular SVG progress bar -->
                  <svg class="w-36 h-36 transform -rotate-90">
                    <circle cx="72" cy="72" r="58" stroke="#F4F6F8" stroke-width="10" fill="transparent" />
                    <circle cx="72" cy="72" r="58" stroke="#FFC300" stroke-width="10" fill="transparent"
                            [attr.stroke-dasharray]="364.4"
                            [attr.stroke-dashoffset]="364.4 - (364.4 * totalPct() / 100)"
                            stroke-linecap="round" class="transition-all duration-700" />
                  </svg>
                  <div class="absolute flex flex-col items-center">
                    <span class="text-3xl font-extrabold text-slate-800" style="font-family: 'Poppins', sans-serif;">
                      {{ totalPct() }}%
                    </span>
                    <span class="text-[10px] uppercase font-bold text-slate-400 mt-1 tracking-wider">
                      Completadas
                    </span>
                  </div>
                </div>
                <p class="text-xs text-slate-400 mt-2" style="font-family: 'Inter', sans-serif;">
                  Tareas completadas / entregadas sobre el total
                </p>
              </div>

              <!-- Mini Calendar -->
              <div class="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-100">
                <div class="flex items-center gap-2 px-5 py-4 border-b border-slate-100">
                  <svg class="w-4.5 h-4.5 text-slate-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <h3 class="font-bold text-slate-800 text-sm" style="font-family: 'Poppins', sans-serif;">
                    Mayo 2026
                  </h3>
                </div>
                <div class="p-4">
                  <div class="grid grid-cols-7 mb-2">
                    @for (d of ['D', 'L', 'M', 'M', 'J', 'V', 'S']; track d) {
                      <div class="text-center text-xs font-bold text-slate-400" style="font-family: 'Inter', sans-serif;">
                        {{ d }}
                      </div>
                    }
                  </div>
                  <div class="grid grid-cols-7 gap-y-1">
                    <!-- Blank padding for first days -->
                    @for (empty of blankDays(); track $index) {
                      <div></div>
                    }
                    <!-- Calendar days -->
                    @for (day of calendarDays(); track day) {
                      <div
                        class="text-center text-xs py-1.5 rounded-lg relative flex items-center justify-center"
                        [style.background-color]="day === todayDay() ? '#0D3B66' : 'transparent'"
                        [style.color]="day === todayDay() ? '#fff' : '#4A5568'"
                        [style.font-weight]="day === todayDay() ? '700' : '400'"
                      >
                        {{ day }}
                        @if (hasCalendarEvent(day) && day !== todayDay()) {
                          <span class="absolute bottom-1 w-1 h-1 rounded-full bg-amber-400"></span>
                        }
                      </div>
                    }
                  </div>
                </div>
                
                <!-- Upcoming events lists -->
                <div class="px-4 pb-4 space-y-2 border-t border-slate-50 pt-3">
                  @for (ev of events().slice(0, 3); track ev.title) {
                    <div class="flex items-center gap-2.5 p-2 rounded-xl bg-slate-50 border border-slate-100">
                      <div
                        class="w-2 h-2 rounded-full flex-shrink-0"
                        [style.background-color]="ev.type === 'deadline' ? '#E74C3C' : ev.type === 'exam' ? '#FFC300' : '#3498DB'"
                      ></div>
                      <div class="flex-1 min-w-0">
                        <p class="text-xs font-semibold text-slate-700 truncate" style="font-family: 'Inter', sans-serif;">
                          {{ ev.title }}
                        </p>
                        <p class="text-[10px] text-slate-400 font-medium">Vence: {{ ev.date }}</p>
                      </div>
                    </div>
                  }
                </div>
              </div>

              <!-- Recent Notifications list widget -->
              <div class="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-100">
                <div class="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                  <h3 class="font-bold text-slate-800 text-sm" style="font-family: 'Poppins', sans-serif;">
                    Avisos recientes
                  </h3>
                  @if (unreadNotifCount() > 0) {
                    <span class="text-xs px-2 py-0.5 rounded-full font-bold bg-rose-500 text-white border-2 border-white shadow-sm">
                      {{ unreadNotifCount() }}
                    </span>
                  }
                </div>
                <div class="divide-y divide-slate-50">
                  @for (notif of recentNotifications(); track notif.id) {
                    <div
                      [routerLink]="'/student/notifications'"
                      class="flex items-start gap-3 px-5 py-3 cursor-pointer hover:bg-slate-50 transition-colors"
                    >
                      <div
                        class="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                        [style.background-color]="getNotifBg(notif.type)"
                      >
                        @if (notif.type === 'new_task') {
                          <svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2" />
                          </svg>
                        } @else if (notif.type === 'graded') {
                          <svg class="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.969 0 1.371 1.24.588 1.81l-3.97 2.883a1 1 0 00-.364 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.971-2.883a1 1 0 00-1.178 0l-3.97 2.883c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.364-1.118L2.98 10.1c-.783-.57-.38-1.81.588-1.81h4.907a1 1 0 00.95-.69l1.519-4.674z" />
                          </svg>
                        } @else if (notif.type === 'deadline') {
                          <svg class="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        } @else {
                          <svg class="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                          </svg>
                        }
                      </div>
                      <div class="flex-1 min-w-0">
                        <p class="text-xs font-bold text-slate-700 truncate" style="font-family: 'Inter', sans-serif;">
                          {{ notif.title }}
                        </p>
                        <p class="text-[10px] text-slate-400 truncate" style="font-family: 'Inter', sans-serif;">
                          {{ notif.description }}
                        </p>
                      </div>
                      @if (!notif.isRead) {
                        <div class="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style="background-color: #FFC300;"></div>
                      }
                    </div>
                  }
                </div>
                <div class="p-3 bg-slate-50 border-t border-slate-100">
                  <button
                    [routerLink]="'/student/notifications'"
                    class="w-full text-xs font-semibold text-center text-slate-600 hover:text-slate-800 transition-all hover:underline"
                    style="font-family: 'Inter', sans-serif;"
                  >
                    Ver todas las notificaciones
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  `
})
export class StudentDashboard {
  private router = inject(Router);
  authService = inject(AuthService);
  taskService = inject(TaskService);
  notificationService = inject(NotificationService);

  studentFirstName = computed(() => {
    const user = this.authService.currentUser();
    return user ? user.name.split(' ')[0] : 'Estudiante';
  });

  // Calculate statistics from signals
  stats = computed(() => {
    const allTasks = this.taskService.tasks();
    const pending = allTasks.filter(t => t.status === 'pending').length;
    const submitted = allTasks.filter(t => t.status === 'submitted').length;
    const overdue = allTasks.filter(t => t.status === 'overdue').length;
    const graded = allTasks.filter(t => t.status === 'graded').length;

    return [
      { label: 'Pendientes', value: pending, icon: 'tasks', color: '#FFC300', bg: '#FFF8E1' },
      { label: 'Entregadas', value: submitted, icon: 'upload', color: '#2ECC71', bg: '#D4EDDA' },
      { label: 'Vencidas', value: overdue, icon: 'alert', color: '#E74C3C', bg: '#F8D7DA' },
      { label: 'Calificadas', value: graded, icon: 'trending', color: '#3498DB', bg: '#D1ECF1' }
    ];
  });

  // Upcoming due tasks (pending)
  upcomingTasks = computed(() => {
    return this.taskService.tasks()
      .filter(t => t.status === 'pending')
      .slice(0, 3);
  });

  // Dynamic progress per subject
  progressList = computed(() => {
    const allTasks = this.taskService.tasks();
    const courses = ['Matemáticas', 'Física', 'Programación', 'Inglés', 'Cálculo'];
    
    return courses.map(subject => {
      const subTasks = allTasks.filter(t => t.subject.toLowerCase().includes(subject.toLowerCase()));
      const total = subTasks.length || 3; // Default total
      const completed = subTasks.filter(t => t.status === 'submitted' || t.status === 'graded').length;
      const pct = Math.round((completed / total) * 100);
      return { subject, completed, total, pct };
    });
  });

  // Overall complete tasks pct
  totalPct = computed(() => {
    const allTasks = this.taskService.tasks();
    if (allTasks.length === 0) return 0;
    const completed = allTasks.filter(t => t.status === 'submitted' || t.status === 'graded').length;
    return Math.round((completed / allTasks.length) * 100);
  });

  // Recent notifications
  recentNotifications = computed(() => {
    return this.notificationService.notifications()
      .filter(n => n.recipientId === '1')
      .slice(0, 3);
  });

  unreadNotifCount = computed(() => {
    return this.notificationService.notifications()
      .filter(n => n.recipientId === '1' && !n.isRead).length;
  });

  // Calendar logic
  todayDay = signal<number>(23); // Current local simulated day
  blankDays = signal<number[]>(Array(5).fill(0)); // Fri-starting offset for May 2026
  calendarDays = signal<number[]>(Array.from({ length: 31 }, (_, i) => i + 1));

  events = signal([
    { date: '2026-05-28', day: 28, title: 'Entrega: Diagrama ER', type: 'deadline' },
    { date: '2026-05-30', day: 30, title: 'Entrega: Algoritmos', type: 'deadline' },
    { date: '2026-06-05', day: 5, title: 'Entrega: Estructuras', type: 'deadline' },
    { date: '2026-05-27', day: 27, title: 'Clase Programación I', type: 'class' },
    { date: '2026-05-29', day: 29, title: 'Examen Parcial Cálculo', type: 'exam' }
  ]);

  hasCalendarEvent(day: number): boolean {
    return this.events().some(e => e.day === day);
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
    const now = new Date('2026-05-23'); // Simulated base time matching system local mock
    const diff = due.getTime() - now.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  getNotifBg(type: string): string {
    if (type === 'new_task') return '#EEF4FF';
    if (type === 'graded') return '#D4EDDA';
    if (type === 'deadline') return '#FFF8E1';
    return '#F4F6F8';
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }
}
