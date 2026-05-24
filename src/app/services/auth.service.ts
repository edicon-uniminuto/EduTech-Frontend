import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User, UserRole } from '../models/types';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/auth';

  // Signals for state management
  currentUser = signal<User | null>(null);
  selectedRole = signal<UserRole | null>(null);
  isMockMode = signal<boolean>(false);

  // Initial Mock Users
  private mockStudent: User = {
    id: '1',
    name: 'María García',
    email: 'estudiante@edutech.com',
    role: 'student',
    courses: 'Matemáticas,Física,Programación,Inglés'
  };

  private mockTeacher: User = {
    id: '2',
    name: 'Prof. Carlos Rodríguez',
    email: 'docente@edutech.com',
    role: 'teacher',
    courses: 'Programación I,Estructuras de Datos,Bases de Datos'
  };

  constructor() {
    // Load from local storage if available
    const savedUser = localStorage.getItem('edutech_user');
    const savedRole = localStorage.getItem('edutech_role');
    const mockState = localStorage.getItem('edutech_mock_mode');
    
    if (savedUser) {
      this.currentUser.set(JSON.parse(savedUser));
    }
    if (savedRole) {
      this.selectedRole.set(savedRole as UserRole);
    }
    if (mockState) {
      this.isMockMode.set(mockState === 'true');
    }
  }

  setSelectedRole(role: UserRole) {
    this.selectedRole.set(role);
    localStorage.setItem('edutech_role', role);
  }

  login(email: string, password: string, role: UserRole): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/login`, { email, password, role }).pipe(
      tap(user => {
        this.currentUser.set(user);
        this.selectedRole.set(user.role);
        this.isMockMode.set(false);
        localStorage.setItem('edutech_user', JSON.stringify(user));
        localStorage.setItem('edutech_role', user.role);
        localStorage.setItem('edutech_mock_mode', 'false');
      }),
      catchError(err => {
        console.warn('Conexión al backend fallida. Usando datos Mock Locales.', err);
        // Fallback to local mocks
        this.isMockMode.set(true);
        localStorage.setItem('edutech_mock_mode', 'true');
        
        let user: User;
        if (role === 'student') {
          user = { ...this.mockStudent, email: email || this.mockStudent.email };
        } else {
          user = { ...this.mockTeacher, email: email || this.mockTeacher.email };
        }
        
        this.currentUser.set(user);
        this.selectedRole.set(user.role);
        localStorage.setItem('edutech_user', JSON.stringify(user));
        localStorage.setItem('edutech_role', user.role);
        
        return of(user);
      })
    );
  }

  register(name: string, email: string, role: UserRole, courses: string): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/register`, { name, email, role, courses }).pipe(
      tap(user => {
        this.currentUser.set(user);
        this.selectedRole.set(user.role);
        this.isMockMode.set(false);
        localStorage.setItem('edutech_user', JSON.stringify(user));
        localStorage.setItem('edutech_role', user.role);
        localStorage.setItem('edutech_mock_mode', 'false');
      }),
      catchError(err => {
        console.warn('Conexión al backend fallida en registro. Usando mock local.', err);
        this.isMockMode.set(true);
        localStorage.setItem('edutech_mock_mode', 'true');
        
        const user: User = {
          id: Math.random().toString(),
          name,
          email,
          role,
          courses
        };
        
        this.currentUser.set(user);
        this.selectedRole.set(user.role);
        localStorage.setItem('edutech_user', JSON.stringify(user));
        localStorage.setItem('edutech_role', user.role);
        
        return of(user);
      })
    );
  }

  logout() {
    this.currentUser.set(null);
    this.selectedRole.set(null);
    localStorage.removeItem('edutech_user');
    localStorage.removeItem('edutech_role');
    localStorage.removeItem('edutech_mock_mode');
  }
}
