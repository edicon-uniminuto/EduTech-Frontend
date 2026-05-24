import { Component, inject, signal, computed, OnInit, AfterViewChecked, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentSidebar } from '../../components/layout/student-sidebar';
import { TopBar } from '../../components/layout/top-bar';
import { MessageService } from '../../services/message.service';
import { AuthService } from '../../services/auth.service';
import { Conversation, Message } from '../../models/types';

@Component({
  selector: 'app-student-messages',
  standalone: true,
  imports: [CommonModule, FormsModule, StudentSidebar, TopBar],
  template: `
    <div class="flex min-h-screen" style="background-color: #F4F6F8;">
      <app-student-sidebar></app-student-sidebar>

      <div class="flex-1 ml-64 flex flex-col h-screen">
        <app-top-bar [title]="'Mensajes Directos'"></app-top-bar>

        <main class="flex-1 flex overflow-hidden">
          <!-- Conversation list sidebar -->
          <div class="w-80 bg-white border-r border-slate-100 flex flex-col flex-shrink-0">
            <div class="p-4 border-b border-slate-50 flex items-center gap-3">
              <span class="text-sm font-bold text-slate-800" style="font-family: 'Poppins', sans-serif;">Chats Activos</span>
            </div>
            
            <div class="flex-1 overflow-y-auto divide-y divide-slate-50">
              @for (conv of messageService.conversations(); track conv.id) {
                <div
                  (click)="selectConversation(conv)"
                  class="flex items-center gap-3 p-4 cursor-pointer hover:bg-slate-50 transition-colors"
                  [class.bg-slate-50]="selectedConv()?.id === conv.id"
                >
                  <div class="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-700 text-sm flex-shrink-0">
                    {{ conv.participantName.charAt(0) }}
                  </div>
                  <div class="flex-1 min-w-0">
                    <div class="flex justify-between items-baseline mb-0.5">
                      <p class="text-xs font-bold text-slate-700 truncate">{{ conv.participantName }}</p>
                      <span class="text-[9px] text-slate-400">{{ formatTime(conv.lastMessageTime) }}</span>
                    </div>
                    <p class="text-[11px] text-slate-400 truncate">{{ conv.lastMessage }}</p>
                  </div>
                  
                  @if (conv.unreadCount > 0) {
                    <span class="w-2.5 h-2.5 rounded-full bg-amber-400 flex-shrink-0 shadow-sm"></span>
                  }
                </div>
              }
            </div>
          </div>

          <!-- Chat Window -->
          <div class="flex-1 flex flex-col bg-slate-50">
            @if (selectedConv()) {
              <!-- Chat Header -->
              <div class="px-6 py-4 bg-white border-b border-slate-100 flex items-center gap-3 flex-shrink-0">
                <div class="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-700 text-sm">
                  {{ selectedConv()!.participantName.charAt(0) }}
                </div>
                <div>
                  <h3 class="text-sm font-bold text-slate-800">{{ selectedConv()!.participantName }}</h3>
                  <p class="text-[10px] text-slate-400 capitalize">Rol: {{ selectedConv()!.participantRole === 'teacher' ? 'Docente' : 'Estudiante' }}</p>
                </div>
              </div>

              <!-- Message History -->
              <div #scrollContainer class="flex-1 overflow-y-auto p-6 space-y-4">
                @for (msg of selectedConv()!.messages; track msg.id) {
                  <div
                    class="flex flex-col max-w-[70%]"
                    [class.ml-auto]="msg.senderId === '1'"
                    [class.items-end]="msg.senderId === '1'"
                    [class.items-start]="msg.senderId !== '1'"
                  >
                    <div
                      class="px-4 py-3 rounded-2xl text-sm leading-relaxed"
                      [style.background-color]="msg.senderId === '1' ? '#0D3B66' : '#fff'"
                      [style.color]="msg.senderId === '1' ? '#fff' : '#334155'"
                      [style.border-bottom-right-radius]="msg.senderId === '1' ? '0px' : ''"
                      [style.border-bottom-left-radius]="msg.senderId !== '1' ? '0px' : ''"
                      class="shadow-sm"
                    >
                      <p>{{ msg.content }}</p>
                    </div>
                    <span class="text-[9px] text-slate-450 mt-1 px-1">
                      {{ formatTime(msg.timestamp) }}
                    </span>
                  </div>
                }
              </div>

              <!-- Chat Input Form -->
              <div class="p-4 bg-white border-t border-slate-150 flex-shrink-0">
                <form (submit)="onSend($event)" class="flex gap-3">
                  <input
                    type="text"
                    name="messageText"
                    [(ngModel)]="messageText"
                    required
                    placeholder="Escribe tu mensaje aquí..."
                    class="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:border-slate-400 focus:bg-white text-slate-800"
                  />
                  <button
                    type="submit"
                    [disabled]="!messageText.trim()"
                    class="px-5 py-3 rounded-2xl font-bold flex items-center justify-center text-white cursor-pointer"
                    style="background-color: #0D3B66;"
                    onmouseenter="this.style.backgroundColor='#081F3F'"
                    onmouseleave="this.style.backgroundColor='#0D3B66'"
                  >
                    <svg class="w-5 h-5 transform rotate-90" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </button>
                </form>
              </div>
            } @else {
              <!-- Empty State -->
              <div class="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <div class="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-sm border border-slate-100 mb-6">
                  <svg class="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h3 class="text-lg font-bold text-slate-700" style="font-family: 'Poppins', sans-serif;">Bandeja de Entrada</h3>
                <p class="text-sm text-slate-400 mt-1 max-w-sm">
                  Selecciona una conversación de la lista de la izquierda para ver el historial de mensajes o iniciar una charla.
                </p>
              </div>
            }
          </div>
        </main>
      </div>
    </div>
  `
})
export class StudentMessages implements OnInit, AfterViewChecked {
  @ViewChild('scrollContainer') private scrollContainer?: ElementRef;

  messageService = inject(MessageService);
  authService = inject(AuthService);

  selectedConv = signal<Conversation | null>(null);
  messageText = '';

  ngOnInit() {
    // Load student messages (student id = 1, role = student)
    this.messageService.loadConversations('1', 'student').subscribe(convs => {
      // Auto-select first conversation by default
      if (convs && convs.length > 0) {
        this.selectConversation(convs[0]);
      }
    });
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  selectConversation(conv: Conversation) {
    this.selectedConv.set(conv);
    this.messageService.markAsRead(conv.participantId, '1').subscribe();
  }

  onSend(event: Event) {
    event.preventDefault();
    if (!this.messageText.trim() || !this.selectedConv()) return;

    const conv = this.selectedConv()!;
    this.messageService.sendMessage(
      '1', // Student ID
      'María García', // Student Name
      'student',
      conv.participantId,
      conv.participantName,
      conv.participantRole,
      this.messageText
    ).subscribe(msg => {
      this.messageText = '';
      
      // Keep local selected conversation messages list updated
      this.selectedConv.update(curr => {
        if (!curr) return null;
        return {
          ...curr,
          lastMessage: msg.content,
          lastMessageTime: msg.timestamp,
          messages: [...curr.messages, msg]
        };
      });
      
      this.scrollToBottom();
    });
  }

  scrollToBottom(): void {
    try {
      if (this.scrollContainer) {
        this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
      }
    } catch (err) {}
  }

  formatTime(dateStr: string): string {
    if (!dateStr) return '';
    try {
      const date = new Date(dateStr);
      return date.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return '';
    }
  }
}
