// features/auth/infrastructure/services/auth-storage.service.ts
import { inject, Injectable } from '@angular/core';
import { User } from '../../domain/models/user.model';
import { StorageService } from 'src/app/core/services/storage.service';

@Injectable({ providedIn: 'root' })
export class AuthStorageService {

  private readonly TOKEN_KEY = 'xolo_token';
  private readonly USER_KEY = 'xolo_user';

  private readonly storageServ = inject(StorageService);

  async saveSession(token: string, user: User): Promise<void> {
    await this.storageServ.save(this.TOKEN_KEY, token);
    await this.storageServ.save(this.USER_KEY, JSON.stringify(user));
  }

  async getToken(): Promise<string> {
    return this.storageServ.get(this.TOKEN_KEY);
  }

  async clearSession(): Promise<void> {
    await this.storageServ.removeAll();
  }
}
