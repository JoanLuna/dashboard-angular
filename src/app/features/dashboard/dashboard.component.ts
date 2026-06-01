import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-page">
      <div class="page-header">
        <h2 class="page-title">Resumen del Sistema</h2>
        <p class="page-subtitle">Monitoreo en tiempo real de operaciones e inventario.</p>
      </div>

      <!-- Stats Grid -->
      <div class="grid-cols-4">
        <!-- Stat Card 1 -->
        <div class="card stat-card">
          <div class="stat-header">
            <span class="stat-label">Ventas Mensuales</span>
            <span class="stat-badge trend-up">+14.2%</span>
          </div>
          <div class="stat-value">$45,231.89</div>
          <div class="stat-desc">+$5,621.00 desde el mes pasado</div>
        </div>

        <!-- Stat Card 2 -->
        <div class="card stat-card">
          <div class="stat-header">
            <span class="stat-label">Usuarios Activos</span>
            <span class="stat-badge trend-up">+8.3%</span>
          </div>
          <div class="stat-value">1,248</div>
          <div class="stat-desc">+96 nuevos registrados hoy</div>
        </div>

        <!-- Stat Card 3 -->
        <div class="card stat-card">
          <div class="stat-header">
            <span class="stat-label">Productos en Catálogo</span>
            <span class="stat-badge trend-down">-1.5%</span>
          </div>
          <div class="stat-value">342</div>
          <div class="stat-desc">5 productos sin stock mínimo</div>
        </div>

        <!-- Stat Card 4 -->
        <div class="card stat-card">
          <div class="stat-header">
            <span class="stat-label">Tasa de Conversión</span>
            <span class="stat-badge trend-up">+4.1%</span>
          </div>
          <div class="stat-value">4.82%</div>
          <div class="stat-desc">Estable durante los últimos 7 días</div>
        </div>
      </div>

      <!-- Main Visual Analytics Section (Grid layout) -->
      <div class="grid-cols-2">
        <!-- Bar Chart Card -->
        <div class="card chart-card">
          <h3 class="card-title">Tendencia de Ventas (Últimos 6 meses)</h3>
          
          <div class="bar-chart-container">
            <div class="bar-chart">
              <div class="chart-column" *ngFor="let item of monthlyData">
                <div class="bar-wrapper">
                  <div class="bar-fill" [style.height]="item.percent + '%'">
                    <span class="bar-value">\${{ item.val }}k</span>
                  </div>
                </div>
                <span class="column-label">{{ item.month }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Latest Activities List -->
        <div class="card activities-card">
          <h3 class="card-title">Actividad Reciente</h3>
          
          <div class="activity-list">
            <div class="activity-item" *ngFor="let act of recentActivities">
              <div class="activity-status" [class]="act.type"></div>
              <div class="activity-details">
                <p class="activity-text"><strong>{{ act.user }}</strong> {{ act.action }}</p>
                <span class="activity-time">{{ act.time }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-page {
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

    /* Stat Cards custom styles */
    .stat-card {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 130px;
      padding: 18px 20px;
    }

    .stat-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
    }

    .stat-label {
      font-size: 12px;
      text-transform: uppercase;
      font-weight: 500;
      color: var(--text-secondary);
      letter-spacing: 0.5px;
    }

    .stat-badge {
      font-size: 11px;
      font-weight: 700;
      padding: 2px 6px;
    }

    .trend-up {
      background-color: rgba(16, 185, 129, 0.15);
      color: #10b981;
    }

    .trend-down {
      background-color: rgba(239, 68, 68, 0.15);
      color: #ef4444;
    }

    .stat-value {
      font-size: 26px;
      font-weight: 700;
      margin: 8px 0 4px 0;
      color: var(--text-primary);
      letter-spacing: -0.5px;
    }

    .stat-desc {
      font-size: 12px;
      color: var(--text-secondary);
    }

    /* CSS Bar Chart Styles */
    .chart-card {
      display: flex;
      flex-direction: column;
    }

    .bar-chart-container {
      flex: 1;
      display: flex;
      align-items: flex-end;
      height: 250px;
      padding-top: 24px;
    }

    .bar-chart {
      display: flex;
      justify-content: space-around;
      align-items: flex-end;
      width: 100%;
      height: 100%;
      border-bottom: 2px solid var(--border-color);
      padding-bottom: 8px;
    }

    .chart-column {
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 12%;
      height: 100%;
      justify-content: flex-end;
    }

    .bar-wrapper {
      width: 100%;
      height: 80%;
      display: flex;
      align-items: flex-end;
      background-color: var(--bg-secondary);
    }

    .bar-fill {
      width: 100%;
      background-color: var(--accent);
      transition: height 0.5s ease-in-out;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      position: relative;
    }

    .bar-fill:hover {
      background-color: var(--accent-hover);
    }

    .bar-value {
      position: absolute;
      top: -22px;
      font-size: 11px;
      font-weight: 500;
      color: var(--text-primary);
    }

    .column-label {
      font-size: 12px;
      color: var(--text-secondary);
      margin-top: 8px;
      font-weight: 500;
    }

    /* Recent activities custom styles */
    .activities-card {
      display: flex;
      flex-direction: column;
    }

    .activity-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .activity-item {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      border-bottom: 1px solid var(--border-color);
      padding-bottom: 12px;
    }

    .activity-item:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    .activity-status {
      width: 8px;
      height: 8px;
      margin-top: 6px;
      flex-shrink: 0;
    }

    .activity-status.info { background-color: var(--accent); }
    .activity-status.success { background-color: #10b981; }
    .activity-status.warning { background-color: #f59e0b; }
    .activity-status.danger { background-color: #ef4444; }

    .activity-details {
      flex: 1;
    }

    .activity-text {
      margin: 0 0 2px 0;
      font-size: 13px;
      color: var(--text-primary);
    }

    .activity-time {
      font-size: 11px;
      color: var(--text-secondary);
    }
  `]
})
export class DashboardComponent {
  monthlyData = [
    { month: 'Ene', percent: 45, val: 24 },
    { month: 'Feb', percent: 65, val: 32 },
    { month: 'Mar', percent: 55, val: 28 },
    { month: 'Abr', percent: 85, val: 41 },
    { month: 'May', percent: 70, val: 35 },
    { month: 'Jun', percent: 95, val: 45 }
  ];

  recentActivities = [
    { type: 'success', user: 'Carlos Mendoza', action: 'creó un nuevo usuario: Ana Gómez.', time: 'Hace 5 min' },
    { type: 'info', user: 'Administrador', action: 'cambió el tema de color a "Azul Oscuro".', time: 'Hace 22 min' },
    { type: 'warning', user: 'Servidor API', action: 'advirtió stock bajo en el producto "Teclado Mecánico".', time: 'Hace 1 hora' },
    { type: 'danger', user: 'Sistema', action: 'bloqueó temporalmente IP 192.168.1.45 por intentos fallidos.', time: 'Hace 3 horas' },
    { type: 'success', user: 'Sofía Martínez', action: 'actualizó el stock del producto "Mouse Ergonómico".', time: 'Hace 5 horas' }
  ];
}
