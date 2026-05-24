import { Injectable, signal, inject, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Task, StudentSubmission, TaskStatus } from '../models/types';
import { AuthService } from './auth.service';
import { Observable, of } from 'rxjs';
import { catchError, tap, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);
  private apiUrl = 'http://localhost:8080/api/tasks';
  private subApiUrl = 'http://localhost:8080/api/submissions';

  // Signals for holding tasks state
  tasks = signal<Task[]>([]);
  submissions = signal<StudentSubmission[]>([]);

  // Seed Mock Data
  private mockTasksSeed: Task[] = [
    {
      id: '1',
      title: 'Algoritmos de Ordenamiento',
      subject: 'Programación I',
      description: 'Implementar los algoritmos de ordenamiento: Bubble Sort, Quick Sort y Merge Sort en Python. Cada algoritmo debe incluir análisis de complejidad temporal y espacial. Agregar casos de prueba con al menos 3 conjuntos de datos diferentes.',
      dueDate: '2026-06-30',
      status: 'pending',
      teacherName: 'Prof. Carlos Rodríguez',
      maxGrade: 100,
      attachments: 'guia_algoritmos.pdf'
    },
    {
      id: '2',
      title: 'Diagrama Entidad-Relación',
      subject: 'Bases de Datos',
      description: 'Diseñar un diagrama ER para un sistema de biblioteca universitaria. Incluir todas las entidades, relaciones, cardinalidades y atributos. Entregar en formato PDF.',
      dueDate: '2026-06-28',
      status: 'submitted',
      teacherName: 'Prof. Carlos Rodríguez',
      submittedDate: '2026-05-25',
      maxGrade: 100,
      attachments: 'instrucciones_ER.pdf'
    },
    {
      id: '3',
      title: 'Taller de Derivadas',
      subject: 'Cálculo Diferencial',
      description: 'Resolver los 20 ejercicios de derivadas propuestos. Mostrar procedimiento completo para cada ejercicio.',
      dueDate: '2026-05-22',
      status: 'overdue',
      teacherName: 'Prof. Ana Martínez',
      maxGrade: 100
    },
    {
      id: '4',
      title: 'Estructuras de Datos Lineales',
      subject: 'Estructuras de Datos',
      description: 'Implementar pilas, colas y listas enlazadas desde cero sin usar librerías externas. Incluir documentación y pruebas unitarias.',
      dueDate: '2026-07-05',
      status: 'pending',
      teacherName: 'Prof. Carlos Rodríguez',
      maxGrade: 100,
      attachments: 'guia_estructuras.pdf'
    },
    {
      id: '5',
      title: 'Essay: Technology in Education',
      subject: 'Inglés Técnico',
      description: 'Write a 500-word essay about the impact of technology in modern education. Use at least 5 references from academic sources.',
      dueDate: '2026-07-10',
      status: 'pending',
      teacherName: 'Prof. Laura Sánchez',
      maxGrade: 100
    },
    {
      id: '6',
      title: 'Proyecto Final: App Web',
      subject: 'Programación I',
      description: 'Desarrollar una aplicación web usando HTML, CSS y JavaScript. La aplicación debe tener al menos 5 funcionalidades y responsive design.',
      dueDate: '2026-05-20',
      status: 'graded',
      grade: 87,
      feedback: 'Excelente trabajo en el diseño responsivo. La funcionalidad de búsqueda podría mejorarse con filtros adicionales. En general, muy buen proyecto.',
      teacherName: 'Prof. Carlos Rodríguez',
      submittedDate: '2026-05-18',
      maxGrade: 100
    },
    {
      id: '7',
      title: 'Análisis de Complejidad',
      subject: 'Estructuras de Datos',
      description: 'Analizar la complejidad temporal y espacial de 10 algoritmos dados. Presentar la notación Big O para cada caso.',
      dueDate: '2026-05-15',
      status: 'graded',
      grade: 92,
      feedback: 'Análisis muy completo y bien fundamentado. Felicitaciones por el trabajo excepcional.',
      teacherName: 'Prof. Carlos Rodríguez',
      submittedDate: '2026-05-14',
      maxGrade: 100
    }
  ];

  private mockSubmissionsSeed: StudentSubmission[] = [
    {
      id: 's1',
      taskId: '6',
      studentId: '1',
      studentName: 'María García',
      submittedDate: '2026-05-18',
      status: 'graded',
      grade: 87,
      feedback: 'Excelente trabajo en el diseño responsivo.',
      fileName: 'proyecto_maria.zip',
      comment: 'Adjunto el proyecto completo con todos los archivos.'
    },
    {
      id: 's2',
      taskId: '7',
      studentId: '1',
      studentName: 'María García',
      submittedDate: '2026-05-14',
      status: 'graded',
      grade: 92,
      feedback: 'Análisis muy completo y bien fundamentado.',
      fileName: 'maria_analisis.pdf',
      comment: 'Espero el taller esté de acuerdo a lo pedido.'
    },
    {
      id: 's3',
      taskId: '2',
      studentId: '1',
      studentName: 'María García',
      submittedDate: '2026-05-25',
      status: 'submitted',
      fileName: 'diagrama_er_maria.pdf',
      comment: 'Adjunto el diagrama entidad-relación de la biblioteca universitaria.'
    },
    {
      id: 's4',
      taskId: '2',
      studentId: 'st2',
      studentName: 'Juan Pérez',
      submittedDate: '2026-05-24',
      status: 'submitted',
      fileName: 'tarea_juan.pdf',
      comment: 'Completado según las instrucciones.'
    },
    {
      id: 's5',
      taskId: '2',
      studentId: 'st3',
      studentName: 'Ana López',
      submittedDate: '2026-05-26',
      status: 'submitted',
      fileName: 'entrega_ana.pdf'
    }
  ];

  constructor() {
    // Initial load
    this.tasks.set(this.mockTasksSeed);
    this.submissions.set(this.mockSubmissionsSeed);
    this.loadTasks().subscribe();
  }

  loadTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl).pipe(
      tap(apiTasks => {
        if (apiTasks && apiTasks.length > 0) {
          this.tasks.set(apiTasks);
          this.authService.isMockMode.set(false);
          localStorage.setItem('edutech_mock_mode', 'false');
        }
      }),
      catchError(err => {
        console.warn('Fallo al cargar tareas del backend, usando datos Mock locales.', err);
        this.authService.isMockMode.set(true);
        localStorage.setItem('edutech_mock_mode', 'true');
        return of(this.tasks());
      })
    );
  }

  loadSubmissions(): Observable<StudentSubmission[]> {
    return this.http.get<StudentSubmission[]>(this.subApiUrl).pipe(
      tap(apiSubs => {
        if (apiSubs) {
          this.submissions.set(apiSubs);
        }
      }),
      catchError(err => {
        console.warn('Fallo al cargar entregas del backend, usando locales.', err);
        return of(this.submissions());
      })
    );
  }

  getTask(id: string): Task | undefined {
    return this.tasks().find(t => t.id === id);
  }

  createTask(task: Omit<Task, 'id'>): Observable<Task> {
    const newTask: Task = {
      ...task,
      id: (this.tasks().length + 1).toString()
    };

    return this.http.post<Task>(this.apiUrl, newTask).pipe(
      tap(savedTask => {
        this.tasks.update(curr => [...curr, savedTask]);
      }),
      catchError(err => {
        console.warn('Fallo al crear tarea en backend, guardando localmente.', err);
        this.tasks.update(curr => [...curr, newTask]);
        return of(newTask);
      })
    );
  }

  updateTask(id: string, updated: Partial<Task>): Observable<Task> {
    const index = this.tasks().findIndex(t => t.id === id);
    if (index === -1) return of({} as Task);
    
    const taskCopy = { ...this.tasks()[index], ...updated };

    return this.http.put<Task>(`${this.apiUrl}/${id}`, taskCopy).pipe(
      tap(savedTask => {
        this.tasks.update(curr => curr.map(t => t.id === id ? savedTask : t));
      }),
      catchError(err => {
        console.warn('Fallo al actualizar tarea en backend, actualizando localmente.', err);
        this.tasks.update(curr => curr.map(t => t.id === id ? taskCopy : t));
        return of(taskCopy);
      })
    );
  }

  deleteTask(id: string): Observable<boolean> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.tasks.update(curr => curr.filter(t => t.id !== id));
      }),
      catchError(err => {
        console.warn('Fallo al borrar en backend, borrando localmente.', err);
        this.tasks.update(curr => curr.filter(t => t.id !== id));
        return of(true);
      }),
      map(() => true)
    );
  }

  submitTask(taskId: string, studentId: string, studentName: string, fileName: string, comment: string): Observable<StudentSubmission> {
    const newSub: StudentSubmission = {
      id: 's' + (this.submissions().length + 1),
      taskId,
      studentId,
      studentName,
      submittedDate: new Date().toISOString().split('T')[0],
      status: 'submitted',
      fileName,
      comment
    };

    return this.http.post<StudentSubmission>(this.subApiUrl, newSub).pipe(
      tap(savedSub => {
        this.submissions.update(curr => [...curr, savedSub]);
        this.tasks.update(curr => curr.map(t => t.id === taskId ? {
          ...t,
          status: 'submitted',
          submittedDate: newSub.submittedDate
        } : t));
      }),
      catchError(err => {
        console.warn('Fallo al enviar entrega al backend, guardando localmente.', err);
        this.submissions.update(curr => [...curr, newSub]);
        this.tasks.update(curr => curr.map(t => t.id === taskId ? {
          ...t,
          status: 'submitted',
          submittedDate: newSub.submittedDate
        } : t));
        return of(newSub);
      })
    );
  }

  evaluateSubmission(submissionId: string, grade: number, feedback: string): Observable<StudentSubmission> {
    return this.http.put<StudentSubmission>(`${this.subApiUrl}/${submissionId}`, { grade, feedback }).pipe(
      tap(savedSub => {
        this.submissions.update(curr => curr.map(s => s.id === submissionId ? savedSub : s));
        
        // Also update the task in-memory list
        this.tasks.update(curr => curr.map(t => t.id === savedSub.taskId ? {
          ...t,
          status: 'graded',
          grade,
          feedback
        } : t));
      }),
      catchError(err => {
        console.warn('Fallo al calificar entrega en backend, actualizando localmente.', err);
        
        const subIndex = this.submissions().findIndex(s => s.id === submissionId);
        if (subIndex === -1) return of({} as StudentSubmission);
        
        const subCopy = { ...this.submissions()[subIndex], grade, feedback, status: 'graded' as const };
        this.submissions.update(curr => curr.map(s => s.id === submissionId ? subCopy : s));
        
        this.tasks.update(curr => curr.map(t => t.id === subCopy.taskId ? {
          ...t,
          status: 'graded',
          grade,
          feedback
        } : t));
        
        return of(subCopy);
      })
    );
  }
}
