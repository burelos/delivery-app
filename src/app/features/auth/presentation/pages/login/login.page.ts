import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonIcon, IonSpinner, NavController } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { mailOutline, lockClosedOutline, eyeOutline, eyeOffOutline, logInOutline, alertCircleOutline } from 'ionicons/icons';
import { OrbitLoaderComponent } from '../../../../../shared/components/orbit-loader/orbit-loader.component';
import { AuthHttpRepository } from '../../../infrastructure/http/auth-http.repository';
import { AuthStorageService } from '../../../infrastructure/services/auth-storage.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonIcon, IonSpinner, OrbitLoaderComponent],
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss']
})
export class LoginPage {

  private authHttpRep = inject(AuthHttpRepository);
  private authStorageServ = inject(AuthStorageService);
  private navCtrl = inject(NavController);

  constructor() {
    addIcons({ mailOutline, lockClosedOutline, eyeOutline, eyeOffOutline, logInOutline, alertCircleOutline });
  }

  correo = signal('');
  password = signal('');
  showPassword = signal(false);
  loading = signal(false);
  error = signal('');

  async login() {
    if (!this.correo() || !this.password()) {
      this.error.set('Por favor completa todos los campos');
      return;
    }

    this.loading.set(true);
    this.error.set('');

    this.authHttpRep.login({
      correo: this.correo(),
      password: this.password(),
      origin: "DELIVERY_APP"
    }).subscribe({
      next: async (res) => {
        if (res.success && res.data) {
          await this.authStorageServ.saveSession(res.data.token, res.data.user);
          this.navCtrl.navigateForward('/nav/catalog');
        } else {
          this.error.set(res.message || 'Credenciales incorrectas');
          this.loading.set(false);
        }
      },
      error: (err: any) => {
        console.error('Login error full:', JSON.stringify(err));
        const status = err?.status ?? '?';
        const msg = err?.error?.message || err?.message || 'Error de conexión';
        this.error.set(`[${status}] ${msg}`);
        this.loading.set(false);
      }
    });
  }

  togglePassword() {
    this.showPassword.set(!this.showPassword());
  }

  goToRegister() {
    this.navCtrl.navigateForward('/auth/create-account');
  }

  goToForgotPassword() {
    this.navCtrl.navigateForward('/auth/forgot-password');
  }
}
