import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Fondo oscuro transparente (Overlay) del modal -->
    <!-- Solo se renderiza si visible es true -->
    <div class="modal-overlay" *ngIf="visible" (click)="onCloseOuter($event)">
      
      <!-- Contenedor del Modal (Tarjeta blanca/oscura plana con bordes rectos) -->
      <div class="modal-card" [style.max-width]="sizeWidth" (click)="$event.stopPropagation()">
        
        <!-- Cabecera del Modal -->
        <div class="modal-header">
          <h3 class="modal-title">{{ title }}</h3>
          
          <!-- Botón de Cerrar (X) -->
          <button (click)="closeModal()" class="close-btn" aria-label="Cerrar modal">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        
        <!-- Cuerpo del Modal: Aquí se proyecta todo lo que se escriba dentro de la etiqueta <app-modal> -->
        <div class="modal-body">
          <ng-content></ng-content>
        </div>
        
        <!-- Pie del Modal: Opcional, se proyecta el bloque marcado con la directiva 'footer' -->
        <div class="modal-footer" *ngIf="showFooter">
          <ng-content select="[footer]"></ng-content>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background-color: rgba(0, 0, 0, 0.55);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
      backdrop-filter: blur(1px);
      padding: 20px;
      animation: fadeIn 0.2s ease-out;
    }

    .modal-card {
      background-color: var(--card-bg);
      border: 1px solid var(--border-color);
      width: 100%;
      box-shadow: var(--shadow);
      display: flex;
      flex-direction: column;
      max-height: 90vh;
      animation: slideUp 0.2s ease-out;
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 20px;
      border-bottom: 1px solid var(--border-color);
    }

    .modal-title {
      font-size: 16px;
      margin: 0;
      font-weight: 500;
      color: var(--text-primary);
    }

    .close-btn {
      background: none;
      border: none;
      color: var(--text-secondary);
      cursor: pointer;
      padding: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: color 0.2s ease;
    }

    .close-btn:hover {
      color: var(--text-primary);
    }

    .modal-body {
      padding: 20px;
      overflow-y: auto;
      flex: 1;
      font-size: 14px;
      color: var(--text-primary);
    }

    .modal-footer {
      padding: 16px 20px;
      border-top: 1px solid var(--border-color);
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      background-color: var(--bg-secondary);
    }

    /* Animaciones suaves en CSS */
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes slideUp {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
  `]
})
export class ModalComponent {
  // Inputs configurables desde el componente padre
  @Input() visible = false; // Controla si se renderiza el modal
  @Input() title = 'Mensaje del sistema'; // Título en la cabecera
  @Input() sizeWidth = '500px'; // Ancho máximo
  @Input() showFooter = true; // Permite ocultar el footer si no se necesita
  @Input() closeOnOverlayClick = true; // Cerrar al hacer click afuera en el fondo

  // Evento que notifica al padre que el modal solicita cerrarse
  @Output() close = new EventEmitter<void>();

  // Emite el evento de cierre al componente padre
  closeModal() {
    this.close.emit();
  }

  // Cierra si el usuario hace click en el fondo oscuro
  onCloseOuter(event: MouseEvent) {
    if (this.closeOnOverlayClick) {
      this.closeModal();
    }
  }
}
