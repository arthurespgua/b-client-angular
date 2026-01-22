import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../services/auth.service';

@Component({
    selector : 'app-register',
    imports  : [
        CommonModule,
        ReactiveFormsModule,
        RouterModule,
        MatCardModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule
    ],
    templateUrl : './register.component.html',
    styleUrl    : './register.component.css'
})
export class RegisterComponent {
    registerForm: FormGroup;
    hidePassword        = signal(true);
    hideConfirmPassword = signal(true);

    constructor(
        private fb          : FormBuilder,
        private authService : AuthService,
        private router      : Router
    ) {
        this.registerForm = this.fb.group({
            name            : ['', [Validators.required, Validators.minLength(2), Validators.maxLength(52)]],
            email           : ['', [Validators.required, Validators.email, Validators.maxLength(52)]],
            password        : ['', [Validators.required, Validators.minLength(6), this.passwordStrengthValidator]],
            confirmPassword : ['', [Validators.required]]
        }, {
            validators: this.passwordMatchValidator
        });
    }

    private passwordStrengthValidator(control: AbstractControl): ValidationErrors | null {
        const value = control.value;
        if (!value) {
            return null;
        }

        const hasUpperCase   = /[A-Z]/.test(value);
        const hasLowerCase   = /[a-z]/.test(value);
        const hasNumeric     = /[0-9]/.test(value);
        const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(value);

        const passwordValid = hasUpperCase && hasLowerCase && hasNumeric && hasSpecialChar;

        return !passwordValid ? { passwordStrength: true } : null;
    }

    private passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
        const password = control.get('password');
        const confirmPassword = control.get('confirmPassword');

        if (!password || !confirmPassword) {
            return null;
        }

        return password.value === confirmPassword.value ? null : { passwordMismatch: true };
    }

    togglePasswordVisibility(): void {
        this.hidePassword.set(!this.hidePassword());
    }

    toggleConfirmPasswordVisibility(): void {
        this.hideConfirmPassword.set(!this.hideConfirmPassword());
    }

    get isLoading() {
        return this.authService.isLoading();
    }

    onSubmit(): void {
        if (this.registerForm.invalid) {
            this.registerForm.markAllAsTouched();
            return;
        }

        this.registerForm.disable();

        const { name, email, password } = this.registerForm.value;

        this.authService.register({ name, email, password }).subscribe({
            next: (response) => {
                this.registerForm.enable();
            },
            error: (error) => {
                console.error('Error en register component:', error);
                this.registerForm.enable();
            }
        });
    }

    getNameErrorMessage(): string {
        const name = this.registerForm.get('name');
        if (name?.hasError('required')) {
            return 'El nombre es requerido';
        }
        if (name?.hasError('minlength')) {
            return 'Mínimo 2 caracteres';
        }
        if (name?.hasError('maxlength')) {
            return 'Máximo 52 caracteres';
        }
        return '';
    }

    getEmailErrorMessage(): string {
        const email = this.registerForm.get('email');
        if (email?.hasError('required')) {
            return 'El correo es requerido';
        }
        if (email?.hasError('email')) {
            return 'Correo inválido';
        }
        if (email?.hasError('maxlength')) {
            return 'Máximo 52 caracteres';
        }
        return '';
    }

    getPasswordErrorMessage(): string {
        const password = this.registerForm.get('password');
        if (password?.hasError('required')) {
            return 'La contraseña es requerida';
        }
        if (password?.hasError('minlength')) {
            return 'Mínimo 6 caracteres';
        }
        if (password?.hasError('passwordStrength')) {
            return 'Debe contener mayúscula, minúscula, número y carácter especial';
        }
        return '';
    }

    getConfirmPasswordErrorMessage(): string {
        const confirmPassword = this.registerForm.get('confirmPassword');
        if (confirmPassword?.hasError('required')) {
            return 'Confirma tu contraseña';
        }
        if (this.registerForm.hasError('passwordMismatch')) {
            return 'Las contraseñas no coinciden';
        }
        return '';
    }
}
