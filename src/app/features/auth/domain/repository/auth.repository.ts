// features/auth/domain/repository/auth.repository.ts
import { Observable } from 'rxjs';
import { AuthResponse, LoginCredentials, RegisterUserData, User } from '../models/user.model';
import { ApiResponse } from 'src/app/core/types/api-response.interface';

export abstract class AuthRepository {

  abstract login(credentials: LoginCredentials): Observable<ApiResponse<AuthResponse>>;
  abstract register(userData: RegisterUserData): Observable<ApiResponse<User>>;

  // Flujo de verificación y olvido de contraseña
  abstract sendVerificationCode(email: string): Observable<ApiResponse<void>>;
  abstract verifyCode(email: string, code: string): Observable<ApiResponse<boolean>>;
  abstract restorePassword(email: string, newPassword: string): Observable<ApiResponse<void>>;

  // Utilidades de validación contra el backend
  abstract validateEmail(email: string): Observable<ApiResponse<boolean>>; // Devuelve true si el email ya existe o es válido
}
