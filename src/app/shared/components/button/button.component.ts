import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-button',
  standalone: true, // Indica que no necesita ser declarado en un NgModule
  imports: [CommonModule], // Importa módulos necesarios como directivas ngIf y ngSwitch
  template: `
    <!-- Botón nativo de HTML con enlace de clases y eventos -->
    <button
      [type]="type"
      [disabled]="disabled || loading"
      (click)="onClick($event)"
      [class]="'btn btn-' + variant"
      [class.loading]="loading"
    >
      <!-- Indicador de Carga si loading es true -->
      <span *ngIf="loading" class="spinner"></span>
      
      <!-- Icono SVG si se indica uno en los inputs y no está cargando -->
      <span *ngIf="icon && !loading" class="btn-icon">
        <ng-container [ngSwitch]="icon">
          <!-- Icono de Sumar (+) -->
          <svg *ngSwitchCase="'plus'" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          
          <!-- Icono de Editar -->
          <svg *ngSwitchCase="'edit'" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
          
          <!-- Icono de Eliminar (Papelera) -->
          <svg *ngSwitchCase="'delete'" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
          
          <!-- Icono de Check (Ok) -->
          <svg *ngSwitchCase="'check'" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><polyline points="20 6 9 17 4 12"></polyline></svg>
          
          <!-- Icono de X (Cerrar / Cancelar) -->
          <svg *ngSwitchCase="'x'" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </ng-container>
      </span>
      
      <!-- Contenido proyectado desde el HTML padre (por ejemplo, el texto del botón) -->
      <span class="btn-label"><ng-content></ng-content></span>
    </button>
  `,
  styles: [`
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 10px 18px;
      font-size: 14px;
      font-weight: 500;
      border: 1px solid transparent;
      cursor: pointer;
      background: none;
      transition: all 0.2s ease;
      height: 40px;
      min-width: 80px;
      outline: none;
    }

    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    /* Estilos para el Tema Claro/Principal (Botón Azul) */
    .btn-primary {
      background-color: var(--accent);
      color: var(--accent-text);
      border-color: var(--accent);
    }
    .btn-primary:hover:not(:disabled) {
      background-color: var(--accent-hover);
      border-color: var(--accent-hover);
    }

    /* Estilos Secundarios (Gris) */
    .btn-secondary {
      background-color: var(--bg-secondary);
      color: var(--text-primary);
      border-color: var(--border-color);
    }
    .btn-secondary:hover:not(:disabled) {
      background-color: var(--border-color);
    }

    /* Estilos de Peligro (Rojo) */
    .btn-danger {
      background-color: #ef4444;
      color: #ffffff;
      border-color: #ef4444;
    }
    .btn-danger:hover:not(:disabled) {
      background-color: #dc2626;
      border-color: #dc2626;
    }

    /* Estilos de Contorno */
    .btn-outline {
      background-color: transparent;
      color: var(--text-primary);
      border-color: var(--border-color);
    }
    .btn-outline:hover:not(:disabled) {
      background-color: var(--bg-secondary);
      border-color: var(--text-secondary);
    }

    .btn-icon {
      display: inline-flex;
      margin-right: 8px;
    }

    /* Círculo de Carga animado */
    .spinner {
      width: 14px;
      height: 14px;
      border: 2px solid currentColor;
      border-top-color: transparent;
      border-radius: 50% !important;
      animation: spin 0.8s linear infinite;
      margin-right: 8px;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class ButtonComponent {
  // @Input permite recibir datos desde el componente padre
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() variant: 'primary' | 'secondary' | 'danger' | 'outline' = 'primary';
  @Input() disabled = false;
  @Input() loading = false;
  @Input() icon?: 'plus' | 'edit' | 'delete' | 'check' | 'x';

  // @Output define un evento personalizado que el padre puede escuchar mediante (btnClick)
  @Output() btnClick = new EventEmitter<MouseEvent>();

  // Manejador del click nativo. Envía el evento al componente padre si no está bloqueado
  onClick(event: MouseEvent) {
    if (!this.disabled && !this.loading) {
      this.btnClick.emit(event); // Notifica al componente padre
    }
  }
}
