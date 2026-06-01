import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SidebarService } from '../../services/sidebar.service';
import { ThemeService, AppTheme } from '../../services/theme.service';
import { MENU_CONFIG } from '../../config/menu.config';
import { MenuItemComponent } from './menu-item/menu-item.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, MenuItemComponent],
  template: `
    <!-- Contenedor principal que reacciona al estado de la barra lateral -->
    <!-- Se aplican clases CSS según si el sidebar está abierto o cerrado -->
    <div class="layout-wrapper" [class.sidebar-open]="sidebarService.isOpen" [class.sidebar-closed]="!sidebarService.isOpen">
      
      <!-- Barra Lateral (Sidebar) -->
      <aside class="sidebar">
        <!-- Área de Logotipo superior -->
        <div class="logo-area">
          <object 
          data="/logosuper.svg" 
          type="image/svg+xml" 
          class="logo-svg"
          style="width: 70%; margin: auto;">
        </object>
        </div>

        <!-- Menú de Navegación Vertical con Scroll -->
        <!-- Se genera recorriendo MENU_CONFIG y mandando llamar al componente recursivo app-menu-item -->
        <nav class="navigation-menu">
          <app-menu-item 
            *ngFor="let item of menuItems" 
            [item]="item" 
            [level]="1"
          >
          </app-menu-item>
        </nav>

        <!-- Selector de Temas en la parte inferior de la barra lateral -->
        <div class="sidebar-footer">
          <div class="footer-title">CONFIGURACIÓN TEMA</div>
          
          <div class="theme-selector-grid">
            <!-- Botón para cada tema disponible -->
            <button 
              *ngFor="let theme of availableThemes" 
              (click)="themeService.setTheme(theme.id)"
              [class]="'theme-btn btn-' + theme.id"
              [class.active]="themeService.currentTheme === theme.id"
              [title]="theme.label"
            >
              <span class="color-preview"></span>
            </button>
          </div>
          <div class="footer-meta">
            <span>v1.0.0 (Sharp Flat)</span>
          </div>
        </div>
      </aside>

      <!-- Área de Contenido de la Pantalla (Derecha) -->
      <div class="main-content">
        <!-- Barra de Navegación Superior -->
        <header class="top-navbar">
          <div class="navbar-left">
            
            <!-- Botón para Ocultar/Mostrar la barra lateral (Efecto de deslizamiento) -->
            <button (click)="sidebarService.toggle()" class="toggle-sidebar-btn" aria-label="Toggle Sidebar">
              <!-- Cambia el ícono SVG según si la barra está abierta o cerrada -->
              <svg *ngIf="sidebarService.isOpen" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              <svg *ngIf="!sidebarService.isOpen" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            </button>
            
            <h1 class="navbar-title">Panel de Control</h1>
          </div>
          
          <div class="navbar-right">
            <!-- Perfil del Administrador en barra superior -->
            <div class="user-profile">
              <span class="user-name">Administrador</span>
              <div class="avatar-box">AD</div>
            </div>
          </div>
        </header>

        <!-- El contenedor donde Angular inyecta dinámicamente cada pantalla (Dashboard, Usuarios, etc.) -->
        <main class="content-body">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .layout-wrapper {
      display: flex;
      height: 100vh;
      width: 100vw;
      position: relative;
      overflow: hidden;
    }

    /* Sidebar Base */
    .sidebar {
      width: 260px;
      height: 100%;
      display: flex;
      flex-direction: column;
      background-color: var(--bg-sidebar);
      border-right: 1px solid var(--border-color);
      position: absolute;
      left: 0;
      top: 0;
      z-index: 100;
      transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    /* Cuando está abierta, posiciona la barra lateral en 0 */
    .layout-wrapper.sidebar-open .sidebar {
      transform: translateX(0);
    }

    /* Cuando está cerrada, la desliza a la izquierda fuera de la pantalla */
    .layout-wrapper.sidebar-closed .sidebar {
      transform: translateX(-260px);
    }

    /* Contenedor del contenido principal */
    .main-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
      transition: padding-left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      width: 100%;
    }

    /* Desplaza el contenido a la derecha para dejar espacio a la barra lateral */
    .layout-wrapper.sidebar-open .main-content {
      padding-left: 260px;
    }

    /* Vuelve a expandir el contenido a ancho completo al ocultar la barra lateral */
    .layout-wrapper.sidebar-closed .main-content {
      padding-left: 0;
    }

    @media (max-width: 768px) {
      .layout-wrapper.sidebar-open .main-content {
        padding-left: 0;
      }
      .layout-wrapper.sidebar-open .sidebar {
        box-shadow: 4px 0 15px rgba(0, 0, 0, 0.25);
      }
    }

    .logo-area {
      height: 64px;
      display: flex;
      align-items: center;
      padding: 0 20px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      gap: 12px;
      color: var(--text-sidebar-active);
    }

    .logo-symbol {
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--accent);
    }

    .logo-text {
      font-size: 16px;
      font-weight: 700;
      letter-spacing: 1.5px;
    }

    .navigation-menu {
      flex: 1;
      overflow-y: auto;
      padding: 16px 0;
    }

    .sidebar-footer {
      padding: 20px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      background-color: rgba(0, 0, 0, 0.15);
    }

    .footer-title {
      font-size: 10px;
      font-weight: 700;
      color: var(--text-sidebar);
      letter-spacing: 1px;
      margin-bottom: 10px;
      text-transform: uppercase;
    }

    .theme-selector-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 8px;
      margin-bottom: 12px;
    }

    .theme-btn {
      aspect-ratio: 1;
      border: 2px solid transparent;
      background: none;
      cursor: pointer;
      padding: 2px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
      height: 32px;
      width: 32px;
    }

    .theme-btn:hover {
      transform: scale(1.1);
    }

    .theme-btn.active {
      border-color: var(--accent);
    }

    .color-preview {
      width: 100%;
      height: 100%;
      display: block;
    }

    .btn-light .color-preview { background-color: #ffffff; border: 1px solid #ccc; }
    .btn-dark .color-preview { background-color: #1e1e1e; }
    .btn-pastel-blue .color-preview { background-color: #b9d5ec; }
    .btn-pastel-red .color-preview { background-color: #f5c4c4; }
    .btn-dark-blue .color-preview { background-color: #0f172a; }

    .footer-meta {
      font-size: 11px;
      color: var(--text-sidebar);
      text-align: center;
      opacity: 0.7;
    }

    .top-navbar {
      height: 64px;
      background-color: var(--card-bg);
      border-bottom: 1px solid var(--border-color);
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 24px;
      z-index: 10;
      box-shadow: var(--shadow);
    }

    .navbar-left {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .toggle-sidebar-btn {
      background: none;
      border: 1px solid var(--border-color);
      color: var(--text-primary);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 8px;
      transition: all 0.2s ease;
      height: 38px;
      width: 38px;
    }

    .toggle-sidebar-btn:hover {
      background-color: var(--bg-secondary);
      border-color: var(--text-secondary);
    }

    .navbar-title {
      font-size: 18px;
      font-weight: 500;
      margin: 0;
    }

    .navbar-right {
      display: flex;
      align-items: center;
    }

    .user-profile {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .user-name {
      font-size: 14px;
      color: var(--text-secondary);
      font-weight: 500;
    }

    .avatar-box {
      width: 36px;
      height: 36px;
      background-color: var(--accent);
      color: var(--accent-text);
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
    }
  `]
})
export class MainLayoutComponent {
  // Cargamos la estructura del menú desde el archivo de configuración
  menuItems = MENU_CONFIG;

  // Temas disponibles mapeados a sus identificadores de estilos
  availableThemes: { id: AppTheme; label: string }[] = [
    { id: 'light', label: 'Claro' },
    { id: 'dark', label: 'Oscuro' },
    { id: 'pastel-blue', label: 'Azul Pastel' },
    { id: 'pastel-red', label: 'Rojo Pastel' },
    { id: 'dark-blue', label: 'Azul Oscuro' }
  ];

  // Inyectamos los servicios en el constructor para usarlos en el HTML
  constructor(
    public sidebarService: SidebarService,
    public themeService: ThemeService
  ) { }
}
