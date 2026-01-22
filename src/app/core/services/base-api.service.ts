import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export abstract class BaseApiService {
    protected abstract get apiUrl(): string;

    constructor(protected http: HttpClient) {}

    protected get<T>(endpoint: string = '', params?: any): Observable<T> {
        const url        = `${this.apiUrl}${endpoint}`;
        const httpParams = this.buildParams(params);

        return this.http.get<T>(url, { params: httpParams });
    }

    protected post<T>(endpoint: string = '', body: any): Observable<T> {
        const url = `${this.apiUrl}${endpoint}`;
        return this.http.post<T>(url, body);
    }

    protected patch<T>(endpoint: string = '', body: any): Observable<T> {
        const url = `${this.apiUrl}${endpoint}`;
        return this.http.patch<T>(url, body);
    }

    protected put<T>(endpoint: string = '', body: any): Observable<T> {
        const url = `${this.apiUrl}${endpoint}`;
        return this.http.put<T>(url, body);
    }

    protected delete<T = void>(endpoint: string = ''): Observable<T> {
        const url = `${this.apiUrl}${endpoint}`;
        return this.http.delete<T>(url);
    }

    private buildParams(params?: any): HttpParams {
        let httpParams = new HttpParams();

        if (params) {
            Object.keys(params).forEach(key => {
                const value = params[key];

                if (value !== null && value !== undefined && value !== '') {
                    httpParams = httpParams.set(key, String(value));
                }
            });
        }

        return httpParams;
    }
}
