import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '@features/auth/services/auth.service';
import { StorageService } from '@core/services/storage.service';

export const authGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const storage     = inject(StorageService);
    const router      = inject(Router);

    if (authService.isAuthenticated()) {
        return true;
    }

    // Additional check: If not authenticated, check for token in storage
    // This allows page reloads to retain authentication state
    const token = storage.getToken();
    if (token) {
        return true;
    }

    // Don't have token or not authenticated -> redirect to login
    return router.createUrlTree(['/auth/login']);
};
