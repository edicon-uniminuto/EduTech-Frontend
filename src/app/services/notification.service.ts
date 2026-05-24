import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Notification, UserRole } from '../models/types';
import { Observable, of } from 'rxjs';
import { catchError, tap, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/notifications';

  // Signals for notifications
  notifications = signal<Notification[]>([]);

  // Seed Mock Data Student
  private mockNotificationsStudentSeed: Notification[] = [
    {
      id: 'n1',
      recipientId: '1',
      type: 'new_task',
      title: 'Nueva tarea publicada',
      description: 'Prof. Carlos publicó "Estructuras de Datos Lineales" en Programación I',
      timestamp: '2026-05-26T08:00:00',
      isRead: false,
      taskId: '4'
    },
    {
      id: 'n2',
      recipientId: '1',
      type: 'graded',
      title: 'Tarea calificada',
      description: 'Tu proyecto "App Web" fue calificado con 87/100',
      timestamp: '2026-05-25T15:30:00',
      isRead: false,
      taskId: '6'
    },
    {
      id: 'n3',
      recipientId: '1',
      type: 'deadline',
      title: 'Fecha límite próxima',
      description: '"Algoritmos de Ordenamiento" vence en 3 días (30 Abr)',
      timestamp: '2026-05-27T07:00:00',
      isRead: false,
      taskId: '1'
    },
    {
      id: 'n4',
      recipientId: '1',
      type: 'new_message',
      title: 'Nuevo mensaje',
      description: 'Prof. Carlos Rodríguez te envió un mensaje',
      timestamp: '2026-05-26T10:30:00',
      isRead: true
    },
    {
      id: 'n5',
      recipientId: '1',
      type: 'graded',
      title: 'Tarea calificada',
      description: '"Análisis de Complejidad" fue calificado con 92/100',
      timestamp: '2026-05-20T14:00:00',
      isRead: true,
      taskId: '7'
    },
    {
      id: 'n6',
      recipientId: '1',
      type: 'deadline',
      title: 'Tarea vencida',
      description: '"Taller de Derivadas" venció el 22 de Abril',
      timestamp: '2026-05-22T23:59:00',
      isRead: true,
      taskId: '3'
    }
  ];

  // Seed Mock Data Teacher
  private mockNotificationsTeacherSeed: Notification[] = [
    {
      id: 'nt1',
      recipientId: '2',
      type: 'submission',
      title: 'Nueva entrega',
      description: 'Ana López entregó "Diagrama Entidad-Relación"',
      timestamp: '2026-05-26T09:00:00',
      isRead: false,
      taskId: '2'
    },
    {
      id: 'nt2',
      recipientId: '2',
      type: 'submission',
      title: 'Nueva entrega',
      description: 'Juan Pérez entregó "Diagrama Entidad-Relación"',
      timestamp: '2026-05-25T18:00:00',
      isRead: false,
      taskId: '2'
    },
    {
      id: 'nt3',
      recipientId: '2',
      type: 'new_message',
      title: 'Nuevo mensaje',
      description: 'María García te envió un mensaje',
      timestamp: '2026-05-26T09:45:00',
      isRead: false
    },
    {
      id: 'nt4',
      recipientId: '2',
      type: 'deadline',
      title: 'Fecha límite hoy',
      description: '"Diagrama Entidad-Relación" vence hoy',
      timestamp: '2026-05-27T07:00:00',
      isRead: true,
      taskId: '2'
    },
    {
      id: 'nt5',
      recipientId: '2',
      type: 'submission',
      title: 'Entrega recibida',
      description: 'Carlos Martínez entregó "Proyecto Final: App Web"',
      timestamp: '2026-05-24T20:00:00',
      isRead: true,
      taskId: '6'
    }
  ];

  constructor() {
    this.notifications.set(this.mockNotificationsStudentSeed);
  }

  loadNotifications(userId: string, role: UserRole): Observable<Notification[]> {
    return this.http.get<Notification[]>(this.apiUrl, { params: { userId } }).pipe(
      tap(apiNotifs => {
        if (apiNotifs) {
          this.notifications.set(apiNotifs);
        }
      }),
      catchError(err => {
        console.warn('Fallo al cargar notificaciones del backend, usando mock locales.', err);
        if (role === 'student') {
          this.notifications.set(this.mockNotificationsStudentSeed);
        } else {
          this.notifications.set(this.mockNotificationsTeacherSeed);
        }
        return of(this.notifications());
      })
    );
  }

  markAsRead(id: string): Observable<boolean> {
    return this.http.put<Notification>(`${this.apiUrl}/${id}`, { read: true, isRead: true }).pipe(
      tap(saved => {
        this.notifications.update(curr => curr.map(n => n.id === id ? saved : n));
      }),
      catchError(err => {
        console.warn('Fallo al marcar como leída en backend, actualizando localmente.', err);
        this.notifications.update(curr => curr.map(n => n.id === id ? { ...n, isRead: true } : n));
        return of(true);
      }),
      map(() => true)
    );
  }

  markAllAsRead(): Observable<boolean> {
    // Local update for simplicity
    this.notifications.update(curr => curr.map(n => ({ ...n, isRead: true })));
    return of(true);
  }

  deleteNotification(id: string): Observable<boolean> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.notifications.update(curr => curr.filter(n => n.id !== id));
      }),
      catchError(err => {
        console.warn('Fallo al borrar notificación en backend, borrando localmente.', err);
        this.notifications.update(curr => curr.filter(n => n.id !== id));
        return of(true);
      }),
      map(() => true)
    );
  }

  clearAll(): Observable<boolean> {
    this.notifications.set([]);
    return of(true);
  }

  addNotification(recipientId: string, type: Notification['type'], title: string, description: string, taskId?: string): Observable<Notification> {
    const newNotif: Notification = {
      id: 'n' + Math.random().toString(),
      recipientId,
      type,
      title,
      description,
      timestamp: new Date().toISOString(),
      isRead: false,
      taskId
    };

    return this.http.post<Notification>(this.apiUrl, newNotif).pipe(
      tap(saved => {
        this.notifications.update(curr => [saved, ...curr]);
      }),
      catchError(err => {
        console.warn('Fallo al crear notificación en backend, guardando localmente.', err);
        this.notifications.update(curr => [newNotif, ...curr]);
        return of(newNotif);
      })
    );
  }
}
