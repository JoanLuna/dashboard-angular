import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MenuItem } from '../../../config/menu.config';

@Component({
  selector: 'app-menu-item',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <div class="menu-item-container">
      
      <!-- CASO 1: Elemento sin hijos (Enlace de navegación simple) -->
      <!-- Se renderiza una etiqueta <a> clásica enrutada con routerLink -->
      <a 
        *ngIf="!item.children"
        [routerLink]="item.route"
        routerLinkActive="active"
        [style.padding-left.px]="level * 16"
        class="menu-link"
      >
        <span class="menu-btn-content">
          <!-- Icono SVG según el nombre -->
          <span *ngIf="item.icon" class="menu-icon">
            <ng-container [ngSwitch]="item.icon">
              <svg *ngSwitchCase="'dashboard'" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><rect x="3" y="3" width="7" height="9"></rect><rect x="14" y="3" width="7" height="5"></rect><rect x="14" y="12" width="7" height="9"></rect><rect x="3" y="16" width="7" height="5"></rect></svg>
              <svg *ngSwitchCase="'users'" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
              <svg *ngSwitchCase="'products'" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
            </ng-container>
          </span>
          <span class="menu-label">{{ item.label }}</span>
        </span>
      </a>

      <!-- CASO 2: Elemento con submenús (Tiene hijos) -->
      <!-- Se renderiza un botón para desplegar u ocultar los elementos secundarios -->
      <button 
        *ngIf="item.children"
        (click)="toggleCollapse()"
        [style.padding-left.px]="level * 16"
        class="menu-button"
        [class.submenu-open]="item.expanded"
      >
        <span class="menu-btn-content">
          <!-- Icono SVG para Reportes -->
          <span *ngIf="item.icon" class="menu-icon">
            <ng-container [ngSwitch]="item.icon">
              <svg *ngSwitchCase="'reports'" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
            </ng-container>
          </span>
          <span class="menu-label">{{ item.label }}</span>
        </span>
        
        <!-- Flecha cheurón de estado: gira 180° si está desplegado -->
        <span class="chevron" [class.rotated]="item.expanded">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </span>
      </button>

      <!-- EXPLICACIÓN DE RECURSIVIDAD (Para principiantes) -->
      <!-- Si el menú está desplegado y tiene hijos, el componente se llama a SÍ MISMO. -->
      <!-- Pasamos cada "child" al input [item] y aumentamos [level] + 1 para sangrar a la derecha -->
      <div 
        *ngIf="item.children && item.expanded"
        class="submenu-container"
      >
        <app-menu-item 
          *ngFor="let child of item.children"
          [item]="child"
          [level]="level + 1"
        >
        </app-menu-item>
      </div>
    </div>
  `,
  styles: [`
    .menu-item-container {
      width: 100%;
      display: flex;
      flex-direction: column;
    }

    .menu-link, .menu-button {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      height: 44px;
      padding-right: 16px;
      background: none;
      border: none;
      color: var(--text-sidebar);
      text-decoration: none;
      cursor: pointer;
      font-size: 14px;
      font-weight: 400;
      transition: all 0.2s ease;
      outline: none;
      border-left: 3px solid transparent;
    }

    .menu-link:hover, .menu-button:hover {
      background-color: var(--bg-sidebar-hover);
      color: var(--text-sidebar-active);
    }

    .menu-link.active {
      background-color: var(--bg-sidebar-hover);
      color: var(--text-sidebar-active);
      border-left: 3px solid var(--accent);
      font-weight: 500;
    }

    .menu-btn-content {
      display: flex;
      align-items: center;
    }

    .menu-icon {
      display: inline-flex;
      margin-right: 10px;
      align-items: center;
    }

    .menu-label {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .chevron {
      display: inline-flex;
      align-items: center;
      transition: transform 0.2s ease;
    }

    .chevron.rotated {
      transform: rotate(180deg);
    }

    .submenu-container {
      display: flex;
      flex-direction: column;
      background-color: rgba(0, 0, 0, 0.1);
      border-left: 1px dashed rgba(255, 255, 255, 0.07);
      margin-left: 8px;
    }
  `]
})
export class MenuItemComponent {
  // Recibimos la configuración del elemento del menú a renderizar
  @Input({ required: true }) item!: MenuItem;
  
  // Nivel de profundidad. Cada subnivel aumenta este número para dar sangría izquierda
  @Input() level = 1;

  // Alterna el estado expanded para abrir o cerrar la rama de hijos
  toggleCollapse() {
    if (this.item.children) {
      this.item.expanded = !this.item.expanded;
    }
  }
}
