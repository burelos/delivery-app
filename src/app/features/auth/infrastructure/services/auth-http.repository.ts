// features/auth/infrastructure/services/auth-http.repository.ts
import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthRepository } from '../../domain/repository/auth.repository';
import { AuthResponse, LoginCredentials, RegisterUserData, User } from '../../domain/models/user.model';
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
    return this.http.post<ApiResponse<User>>(`${this.authCtrlUrl}/register`, userData);
  }

  sendVerificationCode(email: string) {
    return this.http.post<ApiResponse<void>>(`${this.authCtrlUrl}/send-code`, { email });
  }

  verifyCode(email: string, code: string) {
    return this.http.post<ApiResponse<boolean>>(`${this.authCtrlUrl}/verify-code`, { email, code });
  }

  restorePassword(email: string, newPassword: string) {
    return this.http.post<ApiResponse<void>>(`${this.authCtrlUrl}/restore-password`, { email, newPassword });
  }

  validateEmail(email: string) {
    return this.http.get<ApiResponse<boolean>>(`${this.authCtrlUrl}/validate-email?email=${email}`);
  }
}
