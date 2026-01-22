import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '@features/auth/services/auth.service';
import { StorageService } from '@core/services/storage.service';

export const noAuthGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const storage     = inject(StorageService);
    const router      = inject(Router);

    const token = storage.getToken();

    // If exists a token or is authenticated, redirect to tasks
    if (token || authService.isAuthenticated()) {
        return router.createUrlTree(['/tasks']);
    }

    // Not authenticated -> allow access to login/register
    return true;
};
