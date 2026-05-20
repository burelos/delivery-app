import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const PublicGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return !authService.IsLoggedIn ? true : router.createUrlTree(['/nav/catalog']);

};
