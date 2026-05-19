import { inject, Injectable } from '@angular/core';
import { StorageService } from './storage.service';
import { jwtDecode } from 'jwt-decode';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private readonly storageServ = inject(StorageService);

  // Variables para guardar el estado del usuario
  private token: string | null = null;
  private isAuthenticated = false;

  /**
   * Este método se ejecutará UNA sola vez al arrancar la app.
   * Si se recarga la página, se volverá a ejecutar automáticamente.
   */
  public async initializeAuth(): Promise<void> {
    console.log('Inicializando AuthService desde el Storage...');
    try {
      // Intentamos obtener el token guardado
      const savedToken = await this.storageServ.get('auth_token');

      // Validamos que exista Y que no esté expirado por fecha
      if (savedToken && !this.isTokenExpired(savedToken)) {
        this.token = savedToken;
        this.isAuthenticated = true;
        console.log('Usuario restaurado con éxito.');
        return;
      }

      // Si expiró o no existe, limpiamos por seguridad
      await this.storageServ.remove('auth_token');
      this.isAuthenticated = false;
      console.log('La sesión previa ya expiró o no existe.');

    } catch (error) {
      // Manejamos el error en caso de que no exista el token en el storage
      this.token = null;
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

}
