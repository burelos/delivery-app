import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const RootRedirectGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.IsLoggedIn) {
    // Si tiene sesión, va directo al Dashboard/Home
    return router.createUrlTree(['/nav/catalog']);
  } else {
    // Si no, va al Login
    return router.createUrlTree(['/auth/login']);
  }
};
