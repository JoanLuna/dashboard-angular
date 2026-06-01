import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

// Interfaz para configurar cada columna de la tabla
export interface TableColumn {
  key: string;       // El nombre de la propiedad del objeto de datos (por ejemplo, 'nombre')
  label: string;     // El texto que se mostrará en el encabezado de la columna (por ejemplo, 'Nombre Completo')
  type?: 'text' | 'number' | 'currency' | 'date' | 'badge'; // El tipo de visualización
  align?: 'left' | 'center' | 'right'; // Alineación del texto
  badgeClassMap?: { [key: string]: string }; // Mapa para asignar clases CSS a estados del badge
}

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule], // Importa pipes comunes de Angular como CurrencyPipe, DatePipe, DecimalPipe
  template: `
    <div class="table-container">
      <table class="custom-table">
        <!-- Encabezados de Columna -->
        <thead>
          <tr>
            <!-- Generamos dinámicamente las columnas usando *ngFor -->
            <th *ngFor="let col of columns" [style.text-align]="col.align || 'left'">
              {{ col.label }}
            </th>
            <!-- Columna adicional para botones de acción (Editar, Borrar) -->
            <th *ngIf="showActions" class="actions-header">Acciones</th>
          </tr>
        </thead>
        
        <!-- Cuerpo de Datos -->
        <tbody>
          <!-- Mensaje alternativo si no hay registros -->
          <tr *ngIf="paginatedData.length === 0">
            <td [attr.colspan]="columns.length + (showActions ? 1 : 0)" class="empty-row">
              No hay registros disponibles.
            </td>
          </tr>
          
          <!-- Recorremos los datos de la página actual -->
          <tr *ngFor="let row of paginatedData">
            <td *ngFor="let col of columns" [style.text-align]="col.align || 'left'">
              
              <!-- Evaluamos el tipo de columna usando ngSwitch para aplicar formatos -->
              <ng-container [ngSwitch]="col.type || 'text'">
                
                <!-- Formato de Moneda (USD) -->
                <span *ngSwitchCase="'currency'">
                  {{ row[col.key] | currency:'USD':'symbol':'1.2-2' }}
                </span>
                
                <!-- Formato de Fecha -->
                <span *ngSwitchCase="'date'">
                  {{ row[col.key] | date:'dd/MM/yyyy' }}
                </span>
                
                <!-- Formato de Badge (Insignia de Estado con clase dinámica) -->
                <span *ngSwitchCase="'badge'" 
                      [class]="'badge ' + (col.badgeClassMap?.[row[col.key]] || 'badge-default')">
                  {{ row[col.key] }}
                </span>
                
                <!-- Formato de Número con separadores de miles -->
                <span *ngSwitchCase="'number'">
                  {{ row[col.key] | number }}
                </span>
                
                <!-- Formato de texto simple (Por defecto) -->
                <span *ngSwitchDefault>
                  {{ row[col.key] }}
                </span>
              </ng-container>
            </td>
            
            <!-- Celda de Acciones con íconos vectoriales planos -->
            <td *ngIf="showActions" class="actions-cell">
              <!-- Botón de Ver -->
              <button *ngIf="enableView" (click)="onView(row)" class="action-btn view-btn" title="Ver">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              </button>
              
              <!-- Botón de Editar -->
              <button *ngIf="enableEdit" (click)="onEdit(row)" class="action-btn edit-btn" title="Editar">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              </button>
              
              <!-- Botón de Eliminar -->
              <button *ngIf="enableDelete" (click)="onDelete(row)" class="action-btn delete-btn" title="Eliminar">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      
      <!-- Controles de Paginación -->
      <div *ngIf="totalItems > pageSize" class="pagination-container">
        <span class="pagination-info">
          Mostrando {{ startItem }} - {{ endItem }} de {{ totalItems }} registros
        </span>
        <div class="pagination-controls">
          <button 
            [disabled]="currentPage === 1" 
            (click)="setPage(currentPage - 1)" 
            class="page-nav-btn"
          >
            Anterior
          </button>
          <span class="page-indicator">Pág. {{ currentPage }} de {{ totalPages }}</span>
          <button 
            [disabled]="currentPage === totalPages" 
            (click)="setPage(currentPage + 1)" 
            class="page-nav-btn"
          >
            Siguiente
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .table-container {
      width: 100%;
      overflow-x: auto;
      background-color: var(--card-bg);
      border: 1px solid var(--border-color);
    }

    .custom-table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      font-size: 14px;
    }

    .custom-table th {
      background-color: var(--bg-secondary);
      color: var(--text-secondary);
      font-weight: 500;
      padding: 12px 16px;
      text-transform: uppercase;
      font-size: 11px;
      letter-spacing: 0.5px;
      border-bottom: 1px solid var(--border-color);
    }

    .custom-table td {
      padding: 12px 16px;
      color: var(--text-primary);
      border-bottom: 1px solid var(--border-color);
      vertical-align: middle;
    }

    .custom-table tbody tr:hover {
      background-color: var(--bg-secondary);
    }

    .empty-row {
      text-align: center;
      padding: 32px !important;
      color: var(--text-secondary);
      font-style: italic;
    }

    /* Estilos de Insignias de Estado */
    .badge {
      display: inline-block;
      padding: 2px 8px;
      font-size: 11px;
      font-weight: 500;
      text-transform: uppercase;
    }
    .badge-default {
      background-color: var(--bg-secondary);
      color: var(--text-secondary);
    }
    .badge-success {
      background-color: rgba(16, 185, 129, 0.15);
      color: #10b981;
    }
    .badge-warning {
      background-color: rgba(245, 158, 11, 0.15);
      color: #f59e0b;
    }
    .badge-danger {
      background-color: rgba(239, 68, 68, 0.15);
      color: #ef4444;
    }
    .badge-info {
      background-color: rgba(59, 130, 246, 0.15);
      color: #3b82f6;
    }

    .actions-header {
      text-align: right !important;
      width: 120px;
    }
    .actions-cell {
      text-align: right;
      white-space: nowrap;
    }

    .action-btn {
      background: none;
      border: 1px solid var(--border-color);
      color: var(--text-secondary);
      cursor: pointer;
      padding: 6px;
      margin-left: 4px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
    }

    .action-btn:hover {
      color: var(--text-primary);
      border-color: var(--text-secondary);
    }

    .view-btn:hover { color: var(--accent); border-color: var(--accent); }
    .edit-btn:hover { color: #f59e0b; border-color: #f59e0b; }
    .delete-btn:hover { color: #ef4444; border-color: #ef4444; }

    .pagination-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      background-color: var(--card-bg);
      border-top: 1px solid var(--border-color);
      font-size: 13px;
      color: var(--text-secondary);
      flex-wrap: wrap;
      gap: 12px;
    }

    .pagination-controls {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .page-nav-btn {
      background-color: var(--card-bg);
      border: 1px solid var(--border-color);
      color: var(--text-primary);
      padding: 6px 12px;
      cursor: pointer;
      font-size: 13px;
      font-weight: 500;
      transition: all 0.2s ease;
    }

    .page-nav-btn:hover:not(:disabled) {
      background-color: var(--bg-secondary);
      border-color: var(--text-secondary);
    }

    .page-nav-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .page-indicator {
      font-weight: 500;
    }
  `]
})
export class TableComponent implements OnChanges {
  // Entradas de Datos
  @Input() data: any[] = [];
  @Input() columns: TableColumn[] = [];
  @Input() pageSize = 10;
  
  // Habilitadores de Acciones
  @Input() enableView = false;
  @Input() enableEdit = false;
  @Input() enableDelete = false;

  // Emisores de Eventos para avisar al padre qué fila se cliqueó
  @Output() viewRow = new EventEmitter<any>();
  @Output() editRow = new EventEmitter<any>();
  @Output() deleteRow = new EventEmitter<any>();

  // Variables internas para el cálculo de páginas
  currentPage = 1;
  totalPages = 1;
  totalItems = 0;
  paginatedData: any[] = []; // Datos recortados que corresponden a la página activa

  // Propiedad auxiliar para saber si mostrar la columna de botones
  get showActions(): boolean {
    return this.enableView || this.enableEdit || this.enableDelete;
  }

  // Índice de inicio y fin del texto descriptivo inferior
  get startItem(): number {
    return this.totalItems === 0 ? 0 : (this.currentPage - 1) * this.pageSize + 1;
  }

  get endItem(): number {
    const end = this.currentPage * this.pageSize;
    return end > this.totalItems ? this.totalItems : end;
  }

  // OnChanges es un gancho (hook) de ciclo de vida de Angular.
  // Se ejecuta cada vez que cambia el array "data" o el "pageSize" desde fuera.
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] || changes['pageSize']) {
      this.totalItems = this.data ? this.data.length : 0;
      this.totalPages = Math.ceil(this.totalItems / this.pageSize) || 1;
      
      // Aseguramos que la página actual esté dentro de rangos válidos
      if (this.currentPage > this.totalPages) {
        this.currentPage = this.totalPages;
      }
      if (this.currentPage < 1) {
        this.currentPage = 1;
      }
      this.updatePaginatedData(); // Actualizamos la lista de datos a mostrar
    }
  }

  // Cambiar a una página específica
  setPage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.updatePaginatedData();
  }

  // Recorta el arreglo total de datos para mostrar solo los de la página actual
  updatePaginatedData() {
    if (!this.data) {
      this.paginatedData = [];
      return;
    }
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.paginatedData = this.data.slice(startIndex, endIndex);
  }

  // Emisores de eventos
  onView(row: any) {
    this.viewRow.emit(row);
  }

  onEdit(row: any) {
    this.editRow.emit(row);
  }

  onDelete(row: any) {
    this.deleteRow.emit(row);
  }
}
