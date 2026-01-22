import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap, catchError, of } from 'rxjs';
import { StorageService } from '@core/services/storage.service';
import { NotificationService } from '@core/services/notification.service';
import { AuthApiService } from './auth-api.service';
import { LoginDto, RegisterDto, LoginResponse, RegisterResponse, JwtPayload } from '@core/models';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    // STATE (Signals)
    private readonly _currentUser = signal<JwtPayload | null>(null);
    private readonly _isLoading   = signal<boolean>(false);

    readonly currentUser     = this._currentUser.asReadonly();
    readonly isLoading       = this._isLoading.asReadonly();
    readonly isAuthenticated = computed(() => this._currentUser() !== null);

    // CONSTRUCTOR & INITIALIZATION
    constructor(
        private authApi      : AuthApiService,
        private storage      : StorageService,
        private notification : NotificationService,
        private router       : Router
    ) {
        this.initializeAuth();
    }

    private initializeAuth(): void {
        const token = this.storage.getToken();

        if (token) {
            try {
                const decoded = this.decodeToken(token);

                // Verificar si el token ha expirado
                if (decoded && decoded.exp) {
                    const isExpired = Date.now() >= decoded.exp * 1000;

                    if (isExpired) {
                        this.logout();
                        return;
                    }
                }

                this._currentUser.set(decoded);
            } catch (error) {
                console.error('Error al decodificar token:', error);
                this.logout();
            }
        }
    }

    // PUBLIC METHODS - Authentication Operations
    register(data: RegisterDto): Observable<RegisterResponse | null> {
        this._isLoading.set(true);

        return this.authApi.register(data).pipe(
            tap(response => {
                this.handleAuthSuccess(response.data.token, 'Registro exitoso');
            }),
            catchError(error => {
                this.handleAuthError(error, 'Error en el registro');
                return of(null);
            }),
            tap(() => this._isLoading.set(false))
        );
    }

    login(data: LoginDto): Observable<LoginResponse | null> {
        this._isLoading.set(true);

        return this.authApi.login(data).pipe(
            tap(response => {
                this.handleAuthSuccess(response.data.token, 'Inicio de sesión exitoso');
            }),
            catchError(error => {
                this.handleAuthError(error, 'Error al iniciar sesión');
                return of(null);
            }),
            tap(() => this._isLoading.set(false))
        );
    }

    logout(): void {
        this.storage.removeToken();
        this._currentUser.set(null);
        this.router.navigate(['/auth/login']);
        this.notification.info('Sesión cerrada');
    }

    // PRIVATE METHODS - Helpers
    private handleAuthSuccess(token: string, message: string): void {
        if (!token) {
            console.error('Token is undefined or null');
            this.notification.error('Error al procesar la autenticación');
            return;
        }

        this.storage.setToken(token);

        // Decode token and set current user
        const decoded = this.decodeToken(token);
        if (decoded) {
            this._currentUser.set(decoded);
        }

        this.notification.success(message);

        this.router.navigate(['/tasks']);
    }

    private handleAuthError(error: any, defaultMessage: string): void {
        console.error('Auth error:', error);

        let message = defaultMessage;

        if (error.error?.message) {
            message = error.error.message;
        } else if (error.message) {
            message = error.message;
        }

        this.notification.error(message);
    }

    private decodeToken(token: string): JwtPayload | null {
      try {
          const base64Url   = token.split('.')[1];
          const base64      = base64Url.replace(/-/g, '+').replace(/_/g, '/');
          const jsonPayload = decodeURIComponent(
              atob(base64)
                .split('')
                .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
          );

          return JSON.parse(jsonPayload) as JwtPayload;
      } catch (error) {
          console.error('Error al decodificar token:', error);
          return null;
      }
    }
}
