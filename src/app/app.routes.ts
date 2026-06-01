import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layouts/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'users',
        loadComponent: () => import('./features/users/users.component').then(m => m.UsersComponent)
      },
      {
        path: 'products',
        loadComponent: () => import('./features/products/products.component').then(m => m.ProductsComponent)
      },
      {
        path: 'reports/sales/daily/detailed',
        loadComponent: () => import('./features/nested-demo/nested-demo.component').then(m => m.NestedDemoComponent)
      },
      {
        path: 'reports/sales/daily/summary',
        loadComponent: () => import('./features/nested-demo/nested-demo.component').then(m => m.NestedDemoComponent)
      },
      {
        path: 'reports/sales/monthly',
        loadComponent: () => import('./features/nested-demo/nested-demo.component').then(m => m.NestedDemoComponent)
      },
      {
        path: 'reports/audit',
        loadComponent: () => import('./features/nested-demo/nested-demo.component').then(m => m.NestedDemoComponent)
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
