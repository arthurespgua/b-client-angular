import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-loading-screen',
    standalone: true,
    imports: [CommonModule, MatProgressSpinnerModule, MatIconModule],
    template: `
        <div class="loading-screen">
            <div class="loading-content">
                <mat-icon class="app-icon">checklist</mat-icon>
                <h1>ToDo App</h1>
                <mat-spinner diameter="60" color="primary"></mat-spinner>
                <p class="loading-text">Cargando...</p>
            </div>
        </div>
    `,
    styles: [`
        .loading-screen {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            z-index: 9999;
        }

        .loading-content {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 24px;
            animation: fadeIn 0.3s ease-in;
        }

        .app-icon {
            font-size: 72px;
            width: 72px;
            height: 72px;
            color: white;
            animation: pulse 2s infinite;
        }

        h1 {
            font-size: 48px;
            font-weight: 300;
            color: white;
            margin: 0;
            letter-spacing: 2px;
        }

        .loading-text {
            font-size: 18px;
            color: rgba(255, 255, 255, 0.9);
            margin: 0;
            font-weight: 300;
        }

        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(-20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes pulse {
            0%, 100% {
                transform: scale(1);
                opacity: 1;
            }
            50% {
                transform: scale(1.1);
                opacity: 0.8;
            }
        }

        @media (max-width: 768px) {
            .app-icon {
                font-size: 56px;
                width: 56px;
                height: 56px;
            }

            h1 {
                font-size: 36px;
            }

            .loading-text {
                font-size: 16px;
            }
        }
    `]
})
export class LoadingScreenComponent {}
