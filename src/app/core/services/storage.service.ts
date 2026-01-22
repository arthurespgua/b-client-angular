import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '@environments/environment';

@Injectable({
    providedIn: 'root'
})
export class StorageService {
    private readonly COOKIE_CONSENT_KEY = 'cookie_consent';
    private readonly TOKEN_KEY  = environment.tokenKey;
    private readonly platformId = inject(PLATFORM_ID);
    private readonly isBrowser  = isPlatformBrowser(this.platformId);

    // COOKIE CONSENT METHODS
    hasCookieConsent(): boolean {
        if (!this.isBrowser) return false;
        return this.getCookie(this.COOKIE_CONSENT_KEY) === 'true';
    }

    setCookieConsent(accepted: boolean): void {
        if (!this.isBrowser) return;
        if (accepted) {
            this.setCookie(this.COOKIE_CONSENT_KEY, 'true', 365); // 1 año
        } else {
            this.deleteCookie(this.COOKIE_CONSENT_KEY);
        }
    }

    hasAskedForConsent(): boolean {
        if (!this.isBrowser) return false;
        // Check if consent was already asked (in localStorage)
        return localStorage.getItem('consent_asked') === 'true';
    }

    markConsentAsked(): void {
        if (!this.isBrowser) return;
        localStorage.setItem('consent_asked', 'true');
    }

    // TOKEN METHODS
    setToken(token: string): void {
      if (!this.isBrowser) return;
      try {
          // If consent was never asked, default to accepting cookies
          const acceptCookies = !this.hasAskedForConsent() || this.hasCookieConsent();
          
          if (acceptCookies) {
              // Save token in cookie with expiration based on environment setting
              const hours = environment.tokenExpiration / (60 * 60 * 1000);
              this.setCookie(this.TOKEN_KEY, token, hours / 24);
          } else {
              // Save token in sessionStorage if user rejected cookies
              sessionStorage.setItem(this.TOKEN_KEY, token);
          }
      } catch (error) {
          console.error('Error al guardar token:', error);
      }
    }

    getToken(): string | null {
        if (!this.isBrowser) return null;
        try {
            const cookieToken = this.getCookie(this.TOKEN_KEY);
            if (cookieToken) return cookieToken;

            return sessionStorage.getItem(this.TOKEN_KEY);
        } catch (error) {
            console.error('Error al obtener token:', error);
            return null;
        }
    }

    removeToken(): void {
        if (!this.isBrowser) return;
        try {
            this.deleteCookie(this.TOKEN_KEY);
            sessionStorage.removeItem(this.TOKEN_KEY);
        } catch (error) {
            console.error('Error al eliminar token:', error);
        }
    }

    hasToken(): boolean {
        return this.getToken() !== null;
    }

    clearAll(): void {
        if (!this.isBrowser) return;
        try {
            this.removeToken();
            this.deleteCookie(this.COOKIE_CONSENT_KEY);
            sessionStorage.clear();
        } catch (error) {
            console.error('Error al limpiar storage:', error);
        }
    }

    // PRIVATE COOKIE HELPER METHODS
    private setCookie(name: string, value: string, days?: number): void {
        if (!this.isBrowser) return;

        let expires = '';
        if (days) {
            const date = new Date();
            date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
            expires = `; expires=${date.toUTCString()}`;
        }

        document.cookie = `${name}=${value}${expires}; path=/; SameSite=Strict; Secure`;
    }

    private getCookie(name: string): string | null {
        if (!this.isBrowser) return null;

        const nameEQ = `${name}=`;
        const ca     = document.cookie.split(';');

        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }

        return null;
    }

    private deleteCookie(name: string): void {
        if (!this.isBrowser) return;
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    }

    setItem(key: string, value: any): void {
        if (!this.isBrowser) return;
        try {
            const serializedValue = JSON.stringify(value);
            sessionStorage.setItem(key, serializedValue);
        } catch (error) {
            console.error(`Error al guardar ${key}:`, error);
        }
    }

    getItem<T>(key: string): T | null {
        if (!this.isBrowser) return null;
        try {
            const item = sessionStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error(`Error al obtener ${key}:`, error);
            return null;
        }
    }

    removeItem(key: string): void {
        if (!this.isBrowser) return;
        try {
            sessionStorage.removeItem(key);
        } catch (error) {
            console.error(`Error al eliminar ${key}:`, error);
        }
    }
}
