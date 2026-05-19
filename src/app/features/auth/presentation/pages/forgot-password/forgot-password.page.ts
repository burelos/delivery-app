import { NavController } from '@ionic/angular/standalone';
import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { AuthHttpRepository } from '../../../infrastructure/services/auth-http.repository';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss']
})
export class ForgotPasswordPage {

  private authHttpRep = inject(AuthHttpRepository);
  private navCtrl = inject(NavController);

  // Steps: 1 = enter email, 2 = enter code, 3 = new password
  step = signal<1 | 2 | 3>(1);

  // Step 1
  correo = signal('');

  // Step 2
  codigo = signal('');

  // Step 3
  newPassword = signal('');
  confirmPassword = signal('');
  showNewPassword = signal(false);
  showConfirmPassword = signal(false);

  // UI state
  loading = signal(false);
  error = signal('');
  success = signal(false);

  // ─── Step 1: Send recovery code ─────────────────────────────────────────────

  sendCode() {
    if (!this.correo()) {
      this.error.set('Ingresa tu correo electrónico');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.correo())) {
      this.error.set('Ingresa un correo válido');
      return;
    }

    this.loading.set(true);
    this.error.set('');

    // Validate email exists first, then send code
    this.authHttpRep.validateEmail(this.correo()).subscribe({
      next: (res: any) => {
        if (res.success && res.data === true) {
          // Email exists — send verification code
          this.authHttpRep.sendVerificationCode(this.correo()).subscribe({
            next: (codeRes: any) => {
              this.loading.set(false);
              if (codeRes.success) {
                this.step.set(2);
              } else {
                this.error.set(codeRes.message || 'No se pudo enviar el código');
              }
            },
            error: (err: any) => {
              this.loading.set(false);
              this.error.set(err?.error?.message || 'Error al enviar el código');
            }
          });
        } else {
          this.loading.set(false);
          this.error.set('No encontramos una cuenta con ese correo');
        }
      },
      error: (err: any) => {
        this.loading.set(false);
        this.error.set(err?.error?.message || 'Error al verificar el correo');
      }
    });
  }

  // ─── Step 2: Verify code ─────────────────────────────────────────────────────

  verifyCode() {
    if (!this.codigo() || this.codigo().length < 6) {
      this.error.set('Ingresa el código de 6 dígitos');
      return;
    }

    this.loading.set(true);
    this.error.set('');

    this.authHttpRep.verifyCode(this.correo(), this.codigo()).subscribe({
      next: (res: any) => {
        this.loading.set(false);
        if (res.success) {
          this.step.set(3);
        } else {
          this.error.set(res.message || 'Código incorrecto');
        }
      },
      error: (err: any) => {
        this.loading.set(false);
        this.error.set(err?.error?.message || 'Código inválido o expirado');
      }
    });
  }

  resendCode() {
    this.error.set('');
    this.authHttpRep.sendVerificationCode(this.correo()).subscribe({
      next: () => {},
      error: () => {}
    });
  }

  // ─── Step 3: Reset password ──────────────────────────────────────────────────

  resetPassword() {
    if (!this.newPassword() || !this.confirmPassword()) {
      this.error.set('Por favor completa ambos campos');
      return;
    }
    if (this.newPassword() !== this.confirmPassword()) {
      this.error.set('Las contraseñas no coinciden');
      return;
    }
    if (this.newPassword().length < 8) {
      this.error.set('La contraseña debe tener al menos 8 caracteres');
      return;
    }

    this.loading.set(true);
    this.error.set('');

    // Use restorePassword endpoint — passes email; backend uses the verified
    // code session to authorize the reset. Then auto-login.
    this.authHttpRep.restorePassword(this.correo(), this.newPassword()).subscribe({
      next: (res: any) => {
        this.loading.set(false);
        if (res.success) {
          this.success.set(true);
        } else {
          this.error.set(res.message || 'No se pudo restablecer la contraseña');
        }
      },
      error: (err: any) => {
        this.loading.set(false);
        this.error.set(err?.error?.message || 'Error al restablecer la contraseña');
      }
    });
  }

  // ─── Navigation ──────────────────────────────────────────────────────────────

  goBack() {
    this.error.set('');
    if (this.step() === 1) {
      this.navCtrl.navigateForward(['/auth/login']);
    } else if (this.step() === 2) {
      this.step.set(1);
    } else if (this.step() === 3) {
      this.step.set(2);
    }
  }

  goToLogin() {
    this.navCtrl.navigateForward(['/auth/login']);
  }

  toggleNewPassword() {
    this.showNewPassword.set(!this.showNewPassword());
  }

  toggleConfirmPassword() {
    this.showConfirmPassword.set(!this.showConfirmPassword());
  }

  hasUpperCase(p: string): boolean { return /[A-Z]/.test(p); }
  hasNumber(p: string): boolean { return /[0-9]/.test(p); }
  hasMinLength(p: string): boolean { return p.length >= 8; }
}
