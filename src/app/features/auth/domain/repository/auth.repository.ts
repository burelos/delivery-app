import { Observable } from 'rxjs';
import { AuthResponse, LoginCredentials, RegisterUserData, User } from '../models/user.model';
import { ApiResponse } from 'src/app/core/types/api-response.interface';

export abstract class AuthRepository {

  abstract login(credentials: LoginCredentials): Observable<ApiResponse<AuthResponse>>;
  abstract register(userData: RegisterUserData): Observable<ApiResponse<User>>;
  abstract restorePassword(email: string, newPassword: string): Observable<ApiResponse<void>>;

}
