import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { NotificationService } from '@core/services/notification.service';
import { StorageService } from '@core/services/storage.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
    const notification = inject(NotificationService);
    const router       = inject(Router);
    const storage      = inject(StorageService);

    return next(req).pipe(
        catchError((error: HttpErrorResponse) => {
            let errorMessage = 'Ha ocurrido un error inesperado';

            switch (error.status) {
                case 401:
                    // Invalid token or session expired
                    errorMessage = 'Sesión expirada. Por favor, inicia sesión nuevamente';
                    storage.removeToken();
                    router.navigate(['/auth/login']);
                    break;

                case 403:
                    // Without permissions
                    errorMessage = error.error?.message || 'No tienes permisos para realizar esta acción';
                    break;

                case 404:
                    // Resource not found
                    errorMessage = error.error?.message || 'Recurso no encontrado';
                    break;

                case 409:
                    // Conflict error (e.g., duplicate record)
                    errorMessage = error.error?.message || 'Ya existe un registro con estos datos';
                    break;

                case 422:
                    // Validation failed
                    errorMessage = error.error?.message || 'Los datos proporcionados no son válidos';
                    break;

                case 500:
                    // Internal server error
                    errorMessage = 'Error interno del servidor. Por favor, intenta más tarde';
                    break;

                case 0:
                    // Red network error
                    errorMessage = 'Sin conexión al servidor. Verifica tu conexión a internet';
                    break;

                default:
                    // Other errors
                    if (error.error?.message) {
                        errorMessage = error.error.message;
                    } else if (error.message) {
                        errorMessage = error.message;
                    }
            }

            // Show notification only if it's not a 401 error (already handled above)
            if (error.status !== 401) {
                notification.error(errorMessage);
            }

            // Log the error in console for debugging
            console.error('HTTP Error:', {
                status  : error.status,
                message : errorMessage,
                url     : req.url,
                error   : error.error
            });

            return throwError(() => error);
        })
    );
};
