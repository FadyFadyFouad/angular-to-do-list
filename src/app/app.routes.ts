import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { ListComponent } from './list/list.component';
import { AuthComponent } from './auth/auth.component';

export const routes: Routes = [
  {
    path: '',
    component: AuthComponent,
    
  },
  {
    path: 'list',
    // component: ListComponent
    loadComponent: () => import('./list/list.component').then(m => m.ListComponent)
  },
];
