import { Routes } from '@angular/router';
import { authGuard, noAuthGuard } from './core/guards';

export const routes: Routes = [
    {
        path       : '',
        redirectTo : '/tasks',
        pathMatch  : 'full'
    },
    {
        path         : 'auth',
        canActivate  : [noAuthGuard],
        loadChildren : () => import('./features/auth/auth.routes').then(m => m.authRoutes)
    },
    {
        path         : 'tasks',
        canActivate  : [authGuard],
        loadChildren : () => import('./features/tasks/tasks.routes').then(m => m.tasksRoutes)
    },
    {
        path       : '**',
        redirectTo : '/tasks'
    }
];
