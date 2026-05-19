// features/auth/application/login.usecase.ts
import { inject, Injectable } from '@angular/core';
import { tap } from 'rxjs';
import { AuthRepository } from '../domain/repository/auth.repository';
import { AuthStorageService } from '../infrastructure/services/auth-storage.service';
import { LoginCredentials } from '../domain/models/user.model';

@Injectable({ providedIn: 'root' })
export class LoginUseCase {
  private authRepository = inject(AuthRepository);
  private authStorage = inject(AuthStorageService); // Inyectamos el storage local

  execute(credentials: LoginCredentials) {
    return this.authRepository.login(credentials).pipe(
      tap(response => {
        // Una vez que el login es exitoso, guardamos la sesión automáticamente
        this.authStorage.saveSession(response.data.token, response.data.user);
      })
    );
  }
}
