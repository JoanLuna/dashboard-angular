export interface MenuItem {
  label: string;
  icon?: string;       // Lucide or custom SVG name (we will draw inline icons or use CSS symbols)
  route?: string;      // Router Link
  children?: MenuItem[];
  expanded?: boolean;  // For accordion behavior
}

export const MENU_CONFIG: MenuItem[] = [
  {
    label: 'Dashboard',
    icon: 'dashboard',
    route: '/dashboard'
  },
  {
    label: 'Usuarios',
    icon: 'users',
    route: '/users'
  },
  {
    label: 'Productos',
    icon: 'products',
    route: '/products'
  },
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
              },
              {
                label: 'Resumen Rápido',
                route: '/reports/sales/daily/summary'
              }
            ]
          },
          {
            label: 'Reportes Mensuales',
            route: '/reports/sales/monthly'
          }
        ]
      },
      {
        label: 'Auditoría',
        route: '/reports/audit'
      }
    ]
  }
];
