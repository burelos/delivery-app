import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthRepository } from '../../domain/repository/auth.repository';
import { AuthResponse, LoginCredentials, ObjetivoCode, RegisterUserData, User } from '../../domain/models/user.model';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { ApiResponse } from 'src/app/core/types/api-response.interface';

@Injectable({ providedIn: 'root' })
export class AuthHttpRepository implements AuthRepository {

  private http = inject(HttpClient);
  private authCtrlUrl = environment.apiUrl + '/auth';

  login(credentials: LoginCredentials): Observable<ApiResponse<AuthResponse>> {
    return this.http.post<ApiResponse<AuthResponse>>(`${this.authCtrlUrl}/login`, credentials);
  }

  register(userData: RegisterUserData) {
    return this.http.post<ApiResponse<AuthResponse>>(`${this.authCtrlUrl}/register`, userData);
  }

  recoverPassword(uuid: string, newPassword: string) {
    return this.http.post<ApiResponse<void>>(`${this.authCtrlUrl}/recover-password`, { uuid, newPassword });
  }

  sendVerificationCode(email: string, objetivo: ObjetivoCode) {
    return this.http.post<ApiResponse<string>>(`${this.authCtrlUrl}/send-code`, { "correo": email, objetivo });
  }

  verifyCode(uuid: string, code: string) {
    return this.http.post<ApiResponse<boolean>>(`${this.authCtrlUrl}/verify-code`, { uuid, code });
  }

}
