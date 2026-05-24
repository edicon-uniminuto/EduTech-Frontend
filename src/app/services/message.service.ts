import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Message, Conversation, UserRole } from '../models/types';
import { AuthService } from './auth.service';
import { Observable, of } from 'rxjs';
import { catchError, tap, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);
  private apiUrl = 'http://localhost:8080/api/messages';

  // Signals for conversations
  conversations = signal<Conversation[]>([]);

  // Seed Mock Data Student
  private mockConversationsStudentSeed: Conversation[] = [
    {
      id: '2',
      participantId: '2',
      participantName: 'Prof. Carlos Rodríguez',
      participantRole: 'teacher',
      lastMessage: 'Recuerda entregar la tarea de algoritmos antes del viernes.',
      lastMessageTime: '2026-05-26T10:30:00',
      unreadCount: 1,
      messages: [
        {
          id: 'm1',
          senderId: '2',
          senderName: 'Prof. Carlos Rodríguez',
          senderRole: 'teacher',
          recipientId: '1',
          recipientName: 'María García',
          recipientRole: 'student',
          content: 'Hola María, ¿cómo vas con el proyecto de algoritmos?',
          timestamp: '2026-05-26T09:00:00',
          isRead: true
        },
        {
          id: 'm2',
          senderId: '1',
          senderName: 'María García',
          senderRole: 'student',
          recipientId: '2',
          recipientName: 'Prof. Carlos Rodríguez',
          recipientRole: 'teacher',
          content: 'Buenos días profesor, estoy trabajando en el Quick Sort, tengo algunas dudas sobre la implementación.',
          timestamp: '2026-05-26T09:15:00',
          isRead: true
        },
        {
          id: 'm3',
          senderId: '2',
          senderName: 'Prof. Carlos Rodríguez',
          senderRole: 'teacher',
          recipientId: '1',
          recipientName: 'María García',
          recipientRole: 'student',
          content: 'Con gusto te ayudo. ¿Cuál es tu duda específica?',
          timestamp: '2026-05-26T09:30:00',
          isRead: true
        },
        {
          id: 'm4',
          senderId: '1',
          senderName: 'María García',
          senderRole: 'student',
          recipientId: '2',
          recipientName: 'Prof. Carlos Rodríguez',
          recipientRole: 'teacher',
          content: 'No entiendo bien cómo seleccionar el pivote de forma eficiente.',
          timestamp: '2026-05-26T09:45:00',
          isRead: true
        },
        {
          id: 'm5',
          senderId: '2',
          senderName: 'Prof. Carlos Rodríguez',
          senderRole: 'teacher',
          recipientId: '1',
          recipientName: 'María García',
          recipientRole: 'student',
          content: 'Recuerda entregar la tarea de algoritmos antes del viernes.',
          timestamp: '2026-05-26T10:30:00',
          isRead: false
        }
      ]
    },
    {
      id: 'teacher2',
      participantId: 'teacher2',
      participantName: 'Prof. Ana Martínez',
      participantRole: 'teacher',
      lastMessage: 'El taller de derivadas ya venció. Por favor entrégalo cuanto antes.',
      lastMessageTime: '2026-05-23T14:00:00',
      unreadCount: 0,
      messages: [
        {
          id: 'm6',
          senderId: 'teacher2',
          senderName: 'Prof. Ana Martínez',
          senderRole: 'teacher',
          recipientId: '1',
          recipientName: 'María García',
          recipientRole: 'student',
          content: 'El taller de derivadas ya venció. Por favor entrégalo cuanto antes.',
          timestamp: '2026-05-23T14:00:00',
          isRead: true
        }
      ]
    },
    {
      id: 'teacher3',
      participantId: 'teacher3',
      participantName: 'Prof. Laura Sánchez',
      participantRole: 'teacher',
      lastMessage: 'Remember to use proper academic references for your essay.',
      lastMessageTime: '2026-05-25T11:00:00',
      unreadCount: 0,
      messages: [
        {
          id: 'm7',
          senderId: 'teacher3',
          senderName: 'Prof. Laura Sánchez',
          senderRole: 'teacher',
          recipientId: '1',
          recipientName: 'María García',
          recipientRole: 'student',
          content: 'Remember to use proper academic references for your essay.',
          timestamp: '2026-05-25T11:00:00',
          isRead: true
        }
      ]
    }
  ];

  // Seed Mock Data Teacher
  private mockConversationsTeacherSeed: Conversation[] = [
    {
      id: '1',
      participantId: '1',
      participantName: 'María García',
      participantRole: 'student',
      lastMessage: 'No entiendo bien cómo seleccionar el pivote de forma eficiente.',
      lastMessageTime: '2026-05-26T09:45:00',
      unreadCount: 1,
      messages: [] // Will map from student's messages
    },
    {
      id: 'st2',
      participantId: 'st2',
      participantName: 'Juan Pérez',
      participantRole: 'student',
      lastMessage: 'Profesor, ¿podría darme una extensión para la tarea de Bases de Datos?',
      lastMessageTime: '2026-05-25T16:00:00',
      unreadCount: 0,
      messages: [
        {
          id: 'mt1',
          senderId: 'st2',
          senderName: 'Juan Pérez',
          senderRole: 'student',
          recipientId: '2',
          recipientName: 'Prof. Carlos Rodríguez',
          recipientRole: 'teacher',
          content: 'Profesor, ¿podría darme una extensión para la tarea de Bases de Datos?',
          timestamp: '2026-05-25T16:00:00',
          isRead: true
        }
      ]
    },
    {
      id: 'st3',
      participantId: 'st3',
      participantName: 'Ana López',
      participantRole: 'student',
      lastMessage: 'Gracias por la retroalimentación, profesor.',
      lastMessageTime: '2026-05-24T12:30:00',
      unreadCount: 0,
      messages: [
        {
          id: 'mt2',
          senderId: 'st3',
          senderName: 'Ana López',
          senderRole: 'student',
          recipientId: '2',
          recipientName: 'Prof. Carlos Rodríguez',
          recipientRole: 'teacher',
          content: 'Gracias por la retroalimentación, profesor.',
          timestamp: '2026-05-24T12:30:00',
          isRead: true
        }
      ]
    }
  ];

  constructor() {
    // Cross-link first conversation messages
    this.mockConversationsTeacherSeed[0].messages = this.mockConversationsStudentSeed[0].messages;
    
    // Set default initial conversations
    this.conversations.set(this.mockConversationsStudentSeed);
  }

  loadConversations(userId: string, role: UserRole): Observable<Conversation[]> {
    return this.http.get<Conversation[]>(this.apiUrl, { params: { userId } }).pipe(
      tap(apiConvs => {
        if (apiConvs) {
          this.conversations.set(apiConvs);
        }
      }),
      catchError(err => {
        console.warn('Fallo al cargar chats del backend, usando mock locales.', err);
        // Set conversations based on role
        if (role === 'student') {
          this.conversations.set(this.mockConversationsStudentSeed);
        } else {
          this.conversations.set(this.mockConversationsTeacherSeed);
        }
        return of(this.conversations());
      })
    );
  }

  sendMessage(
    senderId: string,
    senderName: string,
    senderRole: UserRole,
    recipientId: string,
    recipientName: string,
    recipientRole: UserRole,
    content: string
  ): Observable<Message> {
    const newMsg: Message = {
      id: 'm' + Math.random().toString(),
      senderId,
      senderName,
      senderRole,
      recipientId,
      recipientName,
      recipientRole,
      content,
      timestamp: new Date().toISOString(),
      isRead: false
    };

    return this.http.post<Message>(this.apiUrl, newMsg).pipe(
      tap(savedMsg => {
        this.addMessageToConversation(recipientId, savedMsg);
      }),
      catchError(err => {
        console.warn('Fallo al enviar mensaje al backend, guardando localmente.', err);
        this.addMessageToConversation(recipientId, newMsg);
        return of(newMsg);
      })
    );
  }

  markAsRead(participantId: string, userId: string): Observable<boolean> {
    return this.http.put<void>(`${this.apiUrl}/${participantId}`, {}, { params: { userId } }).pipe(
      tap(() => {
        this.conversations.update(curr => curr.map(c => {
          if (c.participantId === participantId) {
            return {
              ...c,
              unreadCount: 0,
              messages: c.messages.map(m => m.senderId === participantId ? { ...m, isRead: true } : m)
            };
          }
          return c;
        }));
      }),
      catchError(err => {
        console.warn('Fallo al marcar como leídos en backend, actualizando localmente.', err);
        this.conversations.update(curr => curr.map(c => {
          if (c.participantId === participantId) {
            return {
              ...c,
              unreadCount: 0,
              messages: c.messages.map(m => m.senderId === participantId ? { ...m, isRead: true } : m)
            };
          }
          return c;
        }));
        return of(true);
      }),
      map(() => true)
    );
  }

  private addMessageToConversation(participantId: string, msg: Message) {
    this.conversations.update(curr => {
      const exists = curr.some(c => c.participantId === participantId);
      
      if (exists) {
        return curr.map(c => {
          if (c.participantId === participantId) {
            return {
              ...c,
              lastMessage: msg.content,
              lastMessageTime: msg.timestamp,
              messages: [...c.messages, msg]
            };
          }
          return c;
        });
      } else {
        // Create new conversation
        const newConv: Conversation = {
          id: participantId,
          participantId,
          participantName: msg.recipientId === participantId ? msg.recipientName : msg.senderName,
          participantRole: msg.recipientId === participantId ? msg.recipientRole : msg.senderRole,
          lastMessage: msg.content,
          lastMessageTime: msg.timestamp,
          unreadCount: 0,
          messages: [msg]
        };
        return [newConv, ...curr];
      }
    });
  }
}
