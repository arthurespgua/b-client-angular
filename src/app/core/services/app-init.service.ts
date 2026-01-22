import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AppInitService {
    private platformId = inject(PLATFORM_ID);
    private initializedSubject = new BehaviorSubject<boolean>(false);
    
    public isInitialized$ = this.initializedSubject.asObservable();

    async init(): Promise<void> {
        // Only execute on browser, not with SSR
        if (!isPlatformBrowser(this.platformId)) {
            this.initializedSubject.next(true);
            return;
        }

        // Simulate a minimum load time for better UX (500ms)
        await new Promise(resolve => setTimeout(resolve, 500));

        // Initialization complete
        this.initializedSubject.next(true);
    }
}
