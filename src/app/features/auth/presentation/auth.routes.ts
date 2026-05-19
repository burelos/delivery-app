// features/auth/presentation/auth.routes.ts
import { Routes } from '@angular/router';

export const AUTH_ROUTES: Routes = [
  {
    path: '',
    // Opcional: puedes tener un componente base que comparta el diseño/fondo de Xolo's Delivery
    loadComponent: () => import('./components/auth-card-layout/auth-card-layout.page').then(m => m.AuthCardLayoutPage),
    children: [
      {
        path: 'login',
        loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage)
      },
      {
        path: 'create-account',
        loadComponent: () => import('./pages/create-account/create-account.page').then(m => m.CreateAccoutPage)
      },
      {
        path: 'forgot-password',
        loadComponent: () => import('./pages/forgot-password/forgot-password.page').then(m => m.ForgotPasswordPage)
      },
      { path: '', redirectTo: 'login', pathMatch: 'full' }
    ]
  }
];
