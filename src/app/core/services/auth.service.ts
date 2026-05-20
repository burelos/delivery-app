import { User } from './../../features/auth/domain/models/user.model';
import { inject, Injectable } from '@angular/core';
import { StorageService } from './storage.service';
import { jwtDecode } from 'jwt-decode';
import { environment } from 'src/environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private readonly storageServ = inject(StorageService);

  private readonly TOKEN_KEY = environment.tokenKey;
  private readonly USER_KEY = environment.userKey;

  // Variables para guardar el estado del usuario
  private token: string | null = null;
  private currentUser: User | null = null;
  private isAuthenticated = false;

  /**
   * Este método se ejecutará UNA sola vez al arrancar la app.
   * Si se recarga la página, se volverá a ejecutar automáticamente.
   */
  public async initializeAuth(): Promise<void> {
    console.log('Inicializando AuthService desde el Storage...');
    try {
      // Intentamos obtener el token guardado
      const savedToken = await this.storageServ.get(this.TOKEN_KEY);
      const user: User = JSON.parse(await this.storageServ.get(this.USER_KEY));

      // Validamos que exista Y que no esté expirado por fecha
      if (savedToken && user && !this.isTokenExpired(savedToken)) {
        this.token = savedToken;
        this.currentUser = user;
        this.isAuthenticated = true;
        console.log('Usuario restaurado con éxito.');
        return;
      }

      // Si expiró o no existe, limpiamos por seguridad
      await this.storageServ.remove(this.TOKEN_KEY);
      await this.storageServ.remove(this.USER_KEY);
      this.isAuthenticated = false;
      console.log('La sesión previa ya expiró o no existe.');

    } catch (error) {
      // Manejamos el error en caso de que no exista el token en el storage
      this.token = null;
      this.currentUser = null;
      this.isAuthenticated = false;
      console.log('No se encontró sesión previa activa.');
    }
  }

  // Getters para usar en el resto de la app
  public get IsLoggedIn(): boolean {
    return this.isAuthenticated;
  }

  public get Token(): string | null {
    return this.token;
  }

  public get CurrentUser(): User | null {
    return this.currentUser;
  }

  private isTokenExpired(token: string): boolean {
    try {
      const decoded: any = jwtDecode(token);
      if (!decoded.exp) return true; // Si no tiene fecha, lo tomamos como expirado

      const expirationDate = decoded.exp * 1000; // Convertir a milisegundos
      const now = new Date().getTime();

      return now > expirationDate; // Devuelve 'true' si ya expiró
    } catch (error) {
      return true; // Si el token está mal formado, está "expirado/inválido"
    }
  }

  async logout(): Promise<void> {
    await this.storageServ.removeAll();
    this.token = null;
    this.isAuthenticated = false;
  }

}
