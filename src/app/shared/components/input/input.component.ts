import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-input',
  standalone: true, // Componente autónomo sin necesidad de módulos adicionales
  imports: [CommonModule],
  template: `
    <div class="input-group">
      <!-- Etiqueta del input (se oculta si no se provee) -->
      <label *ngIf="label" [for]="id" class="input-label">
        {{ label }} <span *ngIf="required" class="required-star">*</span>
      </label>
      
      <div class="input-wrapper">
        <!-- Input básico con enlace de valor y evento input para notificar cambios -->
        <input
          [id]="id"
          [type]="type"
          [placeholder]="placeholder"
          [disabled]="disabled"
          [value]="value"
          (input)="onInputChange($event)"
          class="input-field"
          [class.has-error]="error"
        />
      </div>
      
      <!-- Mensaje de error (se muestra solo si se le pasa texto de error) -->
      <span *ngIf="error" class="error-message">{{ error }}</span>
    </div>
  `,
  styles: [`
    .input-group {
      display: flex;
      flex-direction: column;
      margin-bottom: 16px;
      width: 100%;
    }

    .input-label {
      font-size: 13px;
      font-weight: 500;
      color: var(--text-secondary);
      margin-bottom: 6px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .required-star {
      color: #ef4444;
    }

    .input-wrapper {
      position: relative;
      display: flex;
      width: 100%;
    }

    .input-field {
      width: 100%;
      height: 40px;
      padding: 8px 12px;
      font-size: 14px;
      background-color: var(--input-bg);
      border: 1px solid var(--input-border);
      color: var(--input-text);
      outline: none;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }

    .input-field:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 1px var(--accent);
    }

    .input-field:disabled {
      background-color: var(--bg-secondary);
      cursor: not-allowed;
      opacity: 0.7;
    }

    .input-field.has-error {
      border-color: #ef4444 !important;
    }

    .input-field.has-error:focus {
      box-shadow: 0 0 0 1px #ef4444 !important;
    }

    .error-message {
      font-size: 12px;
      color: #ef4444;
      margin-top: 4px;
    }
  `]
})
export class InputComponent {
  // Propiedades de entrada configurables desde fuera
  @Input() id = 'input-' + Math.random().toString(36).substring(2, 9);
  @Input() label?: string;
  @Input() placeholder = '';
  @Input() type = 'text';
  @Input() required = false;
  @Input() error?: string | null = null;
  @Input() disabled = false;

  // 1. Recibimos el valor por aquí
  @Input() value: any = '';

  // 2. Definimos un emisor de eventos que se llame exactamente 'valueChange'
  // Esto le permite a Angular usar la sintaxis de caja de banana: [(value)]="variable"
  @Output() valueChange = new EventEmitter<any>();

  // Cuando el usuario escribe, notificamos al exterior enviando el nuevo texto
  onInputChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.valueChange.emit(this.value); // Emite el cambio al componente padre
  }
}
