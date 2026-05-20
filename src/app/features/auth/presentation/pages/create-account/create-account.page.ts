import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { AuthHttpRepository } from '../../../infrastructure/http/auth-http.repository';
import { AuthStorageService } from '../../../infrastructure/services/auth-storage.service';
import { lastValueFrom } from 'rxjs';
import { addIcons } from 'ionicons';
import { arrowBackOutline, mailOutline, sendOutline } from 'ionicons/icons';
import { VerificationHttpRepository } from '../../../infrastructure/http/verification-http.repository';

@Component({
  selector: 'app-create-account',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  templateUrl: './create-account.page.html',
  styleUrls: ['./create-account.page.scss']
})
export class CreateAccoutPage {
  private authStorageServ = inject(AuthStorageService);
  private authHttpRep = inject(AuthHttpRepository);
  private verfHttpRep = inject(VerificationHttpRepository);
  private router = inject(Router);

  // Navigation state
  step = signal<1 | 2 | 3>(1);

  // Step 1 – Email + code
  correo = signal('');
  codigo = signal('');
  codeSent = signal(false);

  // Step 2 – Personal info
  nombre = signal('');
  app = signal('');   // apellido paterno
  apm = signal('');   // apellido materno

  // Step 3 – Password
  password = signal('');
  confirmPassword = signal('');
  showPassword = signal(false);
  showConfirmPassword = signal(false);

  // UI state
  loading = signal(false);
  error = signal('');

  // Password strength
  passwordStrength = computed(() => {
    const p = this.password();
    if (!p) return 0;
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    return score;
  });

  passwordStrengthLabel = computed(() => {
    const s = this.passwordStrength();
    if (s === 0) return '';
    if (s === 1) return 'Débil';
    if (s === 2) return 'Regular';
    if (s === 3) return 'Buena';
    return 'Excelente';
  });

  passwordStrengthClass = computed(() => {
    const s = this.passwordStrength();
    if (s <= 1) return 'weak';
    if (s === 2) return 'fair';
    if (s === 3) return 'good';
    return 'strong';
  });

  constructor(){
    addIcons({sendOutline,mailOutline,arrowBackOutline});
  }

  // ─── Step 1: Send code ──────────────────────────────────────────────────────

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

    this.verfHttpRep.sendVerificationCode(this.correo()).subscribe({
      next: (res: any) => {
        this.loading.set(false);
        if (res.success) {
          this.codeSent.set(true);
        } else {
          this.error.set(res.message || 'No se pudo enviar el código');
        }
      },
      error: (err: any) => {
        this.loading.set(false);
        this.error.set(err?.error?.message || 'Error al enviar el código');
      }
    });
  }

  // ─── Step 1: Verify code ────────────────────────────────────────────────────

  verifyCode() {
    if (!this.codigo() || this.codigo().length < 6) {
      this.error.set('Ingresa el código de 6 dígitos');
      return;
    }

    this.loading.set(true);
    this.error.set('');

    this.verfHttpRep.verifyCode(
      this.correo(),
      this.codigo())
      .subscribe({
        next: (res: any) => {
          this.loading.set(false);
          if (res.success) {
            this.step.set(2);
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

  // ─── Step 2: Continue to password ───────────────────────────────────────────

  continueToPassword() {
    if (!this.nombre() || !this.app() || !this.apm()) {
      this.error.set('Por favor completa todos los campos');
      return;
    }
    this.error.set('');
    this.step.set(3);
  }

  // ─── Step 3: Register ───────────────────────────────────────────────────────

  register() {
    if (!this.password() || !this.confirmPassword()) {
      this.error.set('Por favor crea tu contraseña');
      return;
    }
    if (this.password() !== this.confirmPassword()) {
      this.error.set('Las contraseñas no coinciden');
      return;
    }
    if (this.password().length < 8) {
      this.error.set('La contraseña debe tener al menos 8 caracteres');
      return;
    }

    this.loading.set(true);
    this.error.set('');

    const dto = {
      correo: this.correo(),
      password: this.password(),
      rol: 'CLIENTE',
      personaDTO: {
        nombre: this.nombre(),
        app: this.app(),
        apm: this.apm()
      }
    };

    lastValueFrom(this.authHttpRep.register(dto))
    .then((res) => {
        if (res.success) {
          // Auto-login after registration
          lastValueFrom(this.authHttpRep.login({
            correo: this.correo(),
            password: this.password()
          }))
          .then(async (loginRes) => {
              if (loginRes.success && loginRes.data) {
                await this.authStorageServ.saveSession(loginRes.data.token, loginRes.data.user);
              }
              this.router.navigate(['/auth/dashboard'], { replaceUrl: true });
            },
            (err) => {
              this.router.navigate(['/auth/login'], { replaceUrl: true });
            }
          );
        } else {
          this.error.set(res.message || 'Error al registrarse');
          this.loading.set(false);
        }
      },
      (err) => {
        this.error.set(err?.error?.message || 'Error al crear la cuenta');
        this.loading.set(false);
      }
    );
  }

  // ─── Navigation ─────────────────────────────────────────────────────────────

  goBack() {
    this.error.set('');
    if (this.step() === 1) {
      if (this.codeSent()) {
        this.codeSent.set(false);
      } else {
        this.router.navigate(['/auth/login']);
      }
    } else if (this.step() === 2) {
      this.step.set(1);
    } else if (this.step() === 3) {
      this.step.set(2);
    }
  }

  goToLogin() {
    this.router.navigate(['/auth/login']);
  }

  togglePassword() {
    this.showPassword.set(!this.showPassword());
  }

  toggleConfirmPassword() {
    this.showConfirmPassword.set(!this.showConfirmPassword());
  }

  hasUpperCase(p: string): boolean { return /[A-Z]/.test(p); }
  hasNumber(p: string): boolean { return /[0-9]/.test(p); }
  hasMinLength(p: string): boolean { return p.length >= 8; }
}
