import { Routes } from '@angular/router';
import { RootRedirectGuard } from './core/guards/root-redirect.guard';
import { PublicGuard } from './core/guards/public.guard';
import { AuthGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // 1. Redirección inicial
  { path: '', canActivate: [RootRedirectGuard], children: [] },

  // 2. Rutas nativas de la app

  // Rutas públicas (Si ya estás logueado, un publicGuard te expulsa de aquí al dashboard)
  { path: 'login', canActivate: [PublicGuard], loadComponent: () => import('./home/home.page').then(m => m.HomePage) },

  { path: 'auth', loadChildren: () => import('./features/auth/presentation/auth.routes').then(m => m.AUTH_ROUTES) },

  // Rutas privadas protegidas
  { path: 'dashboard', canActivate: [AuthGuard], loadComponent: () => import('./dashboard/dashboard.page').then( m => m.DashboardPage) },

  // 3. Ruta Not Found
  { path: '**', loadComponent: () => import('./shared/pages/not-found/not-found.page').then(m => m.NotFoundPage)},
];
