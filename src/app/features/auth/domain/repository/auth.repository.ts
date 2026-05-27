import { ObjetivoCode } from './../models/user.model';
import { Observable } from 'rxjs';
import { AuthResponse, LoginCredentials, RegisterUserData, User } from '../models/user.model';
import { ApiResponse } from 'src/app/core/types/api-response.interface';

export abstract class AuthRepository {

  abstract login(credentials: LoginCredentials): Observable<ApiResponse<AuthResponse>>;
  abstract register(userData: RegisterUserData): Observable<ApiResponse<AuthResponse>>;
  abstract recoverPassword(email: string, newPassword: string): Observable<ApiResponse<void>>;

  abstract sendVerificationCode(email: string, objetivo: ObjetivoCode): Observable<ApiResponse<string>>;
  abstract verifyCode(uuid: string, code: string): Observable<ApiResponse<boolean>>;

}
