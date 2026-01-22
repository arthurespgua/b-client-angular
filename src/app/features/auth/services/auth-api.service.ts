import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environments/environment';
import { BaseApiService } from '@core/services/base-api.service';
import { LoginDto, LoginResponse, RegisterDto, RegisterResponse } from '@core/models';

@Injectable({
    providedIn: 'root'
})
export class AuthApiService extends BaseApiService {
    constructor() {
        super(inject(HttpClient));
    }

    protected get apiUrl(): string {
        return `${environment.apiUrl}/users`;
    }

    register(data: RegisterDto): Observable<RegisterResponse> {
        return this.post<RegisterResponse>('/register', data);
    }

    login(data: LoginDto): Observable<LoginResponse> {
        return this.post<LoginResponse>('/login', data);
    }
}
