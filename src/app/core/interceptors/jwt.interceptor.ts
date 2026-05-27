import { NavController } from '@ionic/angular/standalone';
import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

/** Routes that should NOT receive the Authorization header. */
const PUBLIC_ROUTES: string[] = [
  '/v1/auth/login',
  '/v1/verification/send-code'
];

function isPublicRoute(url: string): boolean {
  return PUBLIC_ROUTES.some((route) => url.includes(route));
}

export const authInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
) => {
  const navCtrl = inject(NavController);
  const authService = inject(AuthService);

  // Skip auth header for public endpoints
  if (isPublicRoute(req.url)) {
    return next(req);
  }

  // Read token directly from AuthService internal storage
  // (populated by loadSession() on app start and saveSession() on login)
  const token = authService.Token;

  console.log(`[AuthInterceptor] ${req.method} ${req.url.split('/api')[1]} | token: ${token ? 'OK' : 'NULL'}`);

  const authReq = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        authService.logout().then(() => {
          navCtrl.navigateForward(['/auth/login'], { replaceUrl: true });
        });
      }
      return throwError(() => error);
    })
  );
};
