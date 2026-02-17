import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/components/layout/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent, // O Layout é o pai
    children: [
      {
        path: 'orders',
        loadChildren: () => import('./orders/orders.routes').then(m => m.ORDER_ROUTES)
      },
      {
        path: 'stores',
        loadComponent: () => import('./orders/pages/dashboard/dashboard.component').then(m => m.DashboardComponent) // Placeholder temporário
      },
      {
        path: '',
        redirectTo: 'orders',
        pathMatch: 'full'
      }
    ]
  },
  // Rota de Login ficaria FORA do Layout
  // { path: 'login', component: LoginComponent } 
];