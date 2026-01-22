import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';

@Injectable({
    providedIn: 'root'
})
export class NotificationService {
    private readonly defaultConfig: MatSnackBarConfig = {
        duration           : 3000,
        horizontalPosition : 'end',
        verticalPosition   : 'top',
    };

    constructor(private snackBar: MatSnackBar) {}

    success(message: string, action: string = 'Cerrar', duration?: number): void {
        this.show(message, action, {
            ...this.defaultConfig,
            duration   : duration ?? this.defaultConfig.duration,
            panelClass : ['snackbar-success']
        });
    }

    error(message: string, action: string = 'Cerrar', duration?: number): void {
        this.show(message, action, {
            ...this.defaultConfig,
            duration   : duration ?? 5000,
            panelClass : ['snackbar-error']
        });
    }

    warning(message: string, action: string = 'Cerrar', duration?: number): void {
        this.show(message, action, {
            ...this.defaultConfig,
            duration   : duration ?? 4000,
            panelClass : ['snackbar-warning']
        });
    }

    info(message: string, action: string = 'Cerrar', duration?: number): void {
        this.show(message, action, {
            ...this.defaultConfig,
            duration: duration ?? this.defaultConfig.duration,
            panelClass: ['snackbar-info']
        });
    }

    show(message: string, action?: string, config?: MatSnackBarConfig): void {
        this.snackBar.open(
            message,
            action,
            config ?? this.defaultConfig
        );
    }

    dismiss(): void {
        this.snackBar.dismiss();
    }
}
