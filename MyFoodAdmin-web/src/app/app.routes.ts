import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'orders',
    loadChildren: () =>
      import('./orders/orders.routes').then(m => m.ORDER_ROUTES)
  },
  {
    path: '',
    redirectTo: 'orders',
    pathMatch: 'full'
  }
];
