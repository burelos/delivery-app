import { Routes } from '@angular/router';
import { RootRedirectGuard } from './core/guards/root-redirect.guard';
import { PublicGuard } from './core/guards/public.guard';
import { AuthGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // 1. Redirección inicial
  { path: '', canActivate: [RootRedirectGuard], children: [] },

  // 2. Rutas públicas (Si ya estás logueado, un publicGuard te expulsa de aquí al dashboard)
  { path: 'auth', canActivate: [PublicGuard], loadChildren: () => import('./features/auth/presentation/auth.routes').then(m => m.AUTH_ROUTES) },

  // 3. Rutas privadas (Necesita loggearse)
  { path: 'nav', canActivate: [AuthGuard], loadChildren: () => import('./features/auth/presentation/auth.routes').then(m => m.AUTH_ROUTES) },

  // 4. Ruta Not Found
  { path: '**', loadComponent: () => import('./shared/pages/not-found/not-found.page').then(m => m.NotFoundPage)},
];
