import { Routes } from '@angular/router';
import { antiAuthGuard } from './authorization/antiAuthGuard/anti-auth-guard';
import { AuthComponent } from './authorization/auth/auth.component';
import { authGuard } from './authorization/authGuard/auth-guard';

export const routes: Routes = [
  {
    path: 'auth',
    component: AuthComponent,
    canActivate: [antiAuthGuard],
  },
  {
    path: 'template-menu',
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    loadChildren: () => import('./template-menu/template-menu.routing'),
  },
  {
    path: '**',
    redirectTo: 'auth',
    pathMatch: 'full',
  },
];
