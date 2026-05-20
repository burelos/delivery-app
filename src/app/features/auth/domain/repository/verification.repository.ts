import { Observable } from 'rxjs';
import { ApiResponse } from 'src/app/core/types/api-response.interface';

export abstract class VerificationRepository {

  abstract sendVerificationCode(email: string): Observable<ApiResponse<void>>;
  abstract verifyCode(email: string, code: string): Observable<ApiResponse<boolean>>;
  abstract validateEmail(email: string): Observable<ApiResponse<boolean>>;

}
