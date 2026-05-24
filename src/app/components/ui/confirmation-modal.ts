import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirmation-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="isOpen" class="fixed inset-0 z-50 flex items-center justify-center">
      <!-- Backdrop -->
      <div class="absolute inset-0 bg-black/40 backdrop-blur-sm" (click)="close.emit()"></div>
      
      <!-- Modal Content -->
      <div
        class="relative bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full mx-4 text-center"
        style="animation: modalIn 0.3s ease;"
      >
        <button
          (click)="close.emit()"
          class="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center"
          style="background-color: #F4F6F8; color: #A0A4A8;"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div
          class="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
          [style.background-color]="bg"
        >
          <!-- Icons based on type -->
          @if (type === 'success') {
            <svg class="w-8 h-8" style="color: #2ECC71;" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          } @else if (type === 'error') {
            <svg class="w-8 h-8" style="color: #E74C3C;" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          } @else {
            <svg class="w-8 h-8" style="color: #3498DB;" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          }
        </div>

        <h3
          class="text-xl font-bold mb-2"
          style="color: #0D3B66; font-family: 'Poppins', sans-serif;"
        >
          {{ title }}
        </h3>
        <p class="text-sm mb-6" style="color: #A0A4A8; font-family: 'Inter', sans-serif;">
          {{ message }}
        </p>

        <div class="flex gap-3 justify-center">
          <button
            *ngIf="actionLabel"
            (click)="action.emit()"
            class="px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200"
            style="background-color: #0D3B66;"
            onmouseenter="this.style.backgroundColor='#081F3F'"
            onmouseleave="this.style.backgroundColor='#0D3B66'"
          >
            {{ actionLabel }}
          </button>
          
          <button
            (click)="close.emit()"
            class="px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
            style="background-color: #FFC300; color: #0D3B66;"
            onmouseenter="this.style.backgroundColor='#FFD966'"
            onmouseleave="this.style.backgroundColor='#FFC300'"
          >
            {{ actionLabel ? 'Cancelar' : 'Aceptar' }}
          </button>
        </div>
      </div>
      
      <style>
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.9) translateY(-20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      </style>
    </div>
  `
})
export class ConfirmationModal {
  @Input() isOpen: boolean = false;
  @Input() type: 'success' | 'error' | 'info' = 'success';
  @Input() title: string = '';
  @Input() message: string = '';
  @Input() actionLabel?: string;

  @Output() close = new EventEmitter<void>();
  @Output() action = new EventEmitter<void>();

  get bg(): string {
    if (this.type === 'success') return '#D4EDDA';
    if (this.type === 'error') return '#F8D7DA';
    return '#D1ECF1';
  }
}
