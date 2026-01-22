import { Component, signal, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { StorageService } from '@core/services/storage.service';

@Component({
    selector : 'app-cookie-consent-banner',
    imports  : [
        CommonModule,
        MatCardModule,
        MatButtonModule,
        MatIconModule
    ],
    templateUrl   : './cookie-consent-banner.component.html',
    styleUrl      : './cookie-consent-banner.component.css',
    encapsulation : ViewEncapsulation.None
})

export class CookieConsentBannerComponent implements OnInit {
    showBanner = signal(true); // Start as true, then hide if needed

    constructor(private storage: StorageService) {}

    ngOnInit(): void {
        const hasAsked = this.storage.hasAskedForConsent();

        // Show banner only if consent has never been asked
        if (hasAsked) {
            this.showBanner.set(false);
        } else {
            this.showBanner.set(true);
        }
    }

    acceptCookies(): void {
        this.storage.setCookieConsent(true);
        this.storage.markConsentAsked();
        this.showBanner.set(false);
    }

    rejectCookies(): void {
        this.storage.markConsentAsked();
        this.showBanner.set(false);
    }
}
