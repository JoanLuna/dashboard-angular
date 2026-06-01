import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-nested-demo',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="nested-demo-page">
      <div class="page-header">
        <h2 class="page-title">{{ pageTitle }}</h2>
        <p class="page-subtitle">Demostración de navegación con submenú vertical de hasta 4 niveles.</p>
      </div>

      <!-- Barra de navegación Breadcrumb para indicar la ruta -->
      <div class="card breadcrumb-card">
        <div class="breadcrumb">
          <span class="crumb">Inicio</span>
          <span class="divider">/</span>
          <span class="crumb">Reportes</span>
          <span class="divider">/</span>
          <span class="crumb">Ventas de Tienda</span>
          <span class="divider">/</span>
          <span class="crumb">Reportes Diarios</span>
          <span class="divider">/</span>
          <span class="crumb active">{{ pageTitle }}</span>
        </div>
      </div>

      <!-- Información Demostrativa -->
      <div class="card content-card">
        <div class="demo-badge">Nivel 4 de Profundidad</div>
        <h3 class="card-title" style="margin-top: 15px;">Estructura del Menú en Código</h3>
        
        <p>Este componente responde a la ruta activa profunda y demuestra que el sistema de menús recursivos es totalmente adaptable. Para agregar un nuevo nivel o pantalla, simplemente edita:</p>
        
        <!-- Bloque de código simple de previsualización -->
        <pre class="code-block"><code>// En src/app/core/config/menu.config.ts
{{ menuSnippet }}</code></pre>

        <h3 class="card-title" style="margin-top: 30px;">Datos del Reporte Generado</h3>
        <p class="summary-paragraph">
          Se han recopilado y estructurado los datos de ventas diarias. Toda la tipografía está formateada usando Roboto Sans-Serif sin bordes redondos en ninguno de los contenedores o elementos interactivos.
        </p>

        <!-- Filas de datos del reporte en tabla simple -->
        <div class="report-stats">
          <div class="stat-row">
            <span class="stat-name">Fecha del reporte:</span>
            <span class="stat-value-text">29 de Mayo, 2026 (Hoy)</span>
          </div>
          <div class="stat-row">
            <span class="stat-name">Total Transacciones:</span>
            <span class="stat-value-text">1,489 operaciones</span>
          </div>
          <div class="stat-row">
            <span class="stat-name">Monto Neto:</span>
            <span class="stat-value-text">$12,450.50 USD</span>
          </div>
          <div class="stat-row">
            <span class="stat-name">Estado de Generación:</span>
            <span class="status-indicator">Completo</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .nested-demo-page {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .page-header {
      margin-bottom: 8px;
    }

    .page-title {
      font-size: 22px;
      font-weight: 500;
      margin-bottom: 4px;
    }

    .page-subtitle {
      color: var(--text-secondary);
      font-size: 14px;
      margin: 0;
    }

    .breadcrumb-card {
      padding: 12px 20px;
      margin-bottom: 0;
    }

    .breadcrumb {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      color: var(--text-secondary);
      flex-wrap: wrap;
    }

    .divider {
      color: var(--border-color);
    }

    .crumb.active {
      color: var(--accent);
      font-weight: 500;
    }

    .demo-badge {
      display: inline-block;
      background-color: var(--accent);
      color: var(--accent-text);
      padding: 4px 10px;
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .code-block {
      background-color: var(--bg-secondary);
      border: 1px solid var(--border-color);
      padding: 16px;
      font-family: monospace;
      font-size: 13px;
      color: var(--text-primary);
      overflow-x: auto;
      margin-top: 12px;
    }

    .code-block code {
      font-family: 'Consolas', 'Courier New', monospace;
    }

    .summary-paragraph {
      font-size: 14px;
      color: var(--text-secondary);
      line-height: 1.6;
    }

    .report-stats {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-top: 20px;
      max-width: 450px;
    }

    .stat-row {
      display: flex;
      justify-content: space-between;
      border-bottom: 1px solid var(--border-color);
      padding-bottom: 8px;
      font-size: 14px;
    }

    .stat-row:last-child {
      border-bottom: none;
    }

    .stat-name {
      color: var(--text-secondary);
    }

    .stat-value-text {
      font-weight: 500;
      color: var(--text-primary);
    }

    .status-indicator {
      background-color: rgba(16, 185, 129, 0.15);
      color: #10b981;
      padding: 1px 8px;
      font-size: 12px;
      font-weight: 500;
    }
  `]
})
export class NestedDemoComponent implements OnInit {
  pageTitle = 'Reporte Detallado';
  
  // Snippet de código ilustrativo para mostrar en pantalla
  menuSnippet = `export const MENU_CONFIG: MenuItem[] = [
  {
    label: 'Reportes',
    icon: 'reports',
    children: [
      {
        label: 'Ventas de Tienda',
        children: [
          {
            label: 'Reportes Diarios',
            children: [
              {
                label: 'Reporte Detallado',
                route: '/reports/sales/daily/detailed'
              }
            ]
          }
        ]
      }
    ]
  }
];`;

  // Inyectamos ActivatedRoute para leer datos de la ruta actual
  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    // Escuchamos los cambios en la URL activa para actualizar dinámicamente el título en pantalla
    this.route.url.subscribe(url => {
      const path = url.map(segment => segment.path).join('/');
      if (path.includes('summary')) {
        this.pageTitle = 'Resumen Rápido';
      } else if (path.includes('monthly')) {
        this.pageTitle = 'Reportes Mensuales';
      } else if (path.includes('audit')) {
        this.pageTitle = 'Bitácora de Auditoría';
      } else {
        this.pageTitle = 'Reporte Detallado Diario';
      }
    });
  }
}
