import { Component, signal, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { LoadingScreenComponent } from '@shared/components/loading-screen/loading-screen.component';

@Component({
    selector    : 'app-root',
    imports     : [CommonModule, RouterOutlet, LoadingScreenComponent],
    templateUrl : './app.html',
    styleUrl    : './app.css'
})
export class App implements OnInit {
    protected readonly title = signal('client-angular');
    protected readonly isLoading = signal(true);
    
    private platformId = inject(PLATFORM_ID);

    async ngOnInit(): Promise<void> {
        // Only execute on browser, not with SSR
        if (!isPlatformBrowser(this.platformId)) {
            this.isLoading.set(false);
            return;
        }

        // Show loading screen for a minimum time (800ms) for better UX
        // This ensures users see the loading screen before navigation happens
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Hide loading screen and let guards handle navigation
        this.isLoading.set(false);
    }
}
