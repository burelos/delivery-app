import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { ApiResponse } from 'src/app/core/types/api-response.interface';
import { VerificationRepository } from '../../domain/repository/verification.repository';

@Injectable({ providedIn: 'root' })
export class VerificationHttpRepository implements VerificationRepository {

  private http = inject(HttpClient);
  private authCtrlUrl = environment.apiUrl + '/verification';

  sendVerificationCode(email: string) {
    return this.http.post<ApiResponse<void>>(`${this.authCtrlUrl}/send-code`, { email });
  }

  verifyCode(email: string, code: string) {
    return this.http.post<ApiResponse<boolean>>(`${this.authCtrlUrl}/verify-code`, { email, code });
  }


  validateEmail(email: string) {
    return this.http.get<ApiResponse<boolean>>(`${this.authCtrlUrl}/validate-email?email=${email}`);
  }
}
