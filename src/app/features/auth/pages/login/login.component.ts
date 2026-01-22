import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../services/auth.service';
import { CookieConsentBannerComponent } from '@core/components/cookie-consent-banner/cookie-consent-banner.component';

@Component({
    selector: 'app-login',
    imports: [
        CommonModule,
        ReactiveFormsModule,
        RouterModule,
        MatCardModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
        CookieConsentBannerComponent
    ],
    templateUrl: './login.component.html',
    styleUrl: './login.component.css'
})
export class LoginComponent {
    loginForm: FormGroup;
    hidePassword = signal(true);

    constructor(
        private fb          : FormBuilder,
        private authService : AuthService,
        private router      : Router
    ) {
        this.loginForm = this.fb.group({
            email    : ['', [Validators.required, Validators.email]],
            password : ['', [Validators.required, Validators.minLength(6)]]
        });
    }

    togglePasswordVisibility(): void {
        this.hidePassword.set(!this.hidePassword());
    }

    get isLoading() {
        return this.authService.isLoading();
    }

    onSubmit(): void {
        if (this.loginForm.invalid) {
            this.loginForm.markAllAsTouched();
            return;
        }

        this.loginForm.disable();

        const { email, password } = this.loginForm.value;

        this.authService.login({ email, password }).subscribe({
            next: (response) => {
                this.loginForm.enable();
            },
            error: (error) => {
                console.error('Error en login component:', error);
                this.loginForm.enable();
            }
        });
    }

    getEmailErrorMessage(): string {
        const email = this.loginForm.get('email');
        if (email?.hasError('required')) {
            return 'El correo es requerido';
        }
        if (email?.hasError('email')) {
            return 'Correo inválido';
        }
        return '';
    }

    getPasswordErrorMessage(): string {
        const password = this.loginForm.get('password');
        if (password?.hasError('required')) {
            return 'La contraseña es requerida';
        }
        if (password?.hasError('minlength')) {
            return 'Mínimo 6 caracteres';
        }
        return '';
    }
}
