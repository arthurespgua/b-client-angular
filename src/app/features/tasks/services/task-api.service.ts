import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environments/environment';
import { BaseApiService } from '@core/services/base-api.service';
import { Task, CreateTaskDto, UpdateTaskDto, TaskListResponse } from '@core/models';

/**
 * Task API Service
 * 
 * Endpoints:
 * - GET /tasks/todo/list         - Get all tasks for the authenticated user
 * - GET /tasks/todo/list/:id     - Get task by ID
 * - POST /tasks/todo/create      - Create new task
 * - PATCH /tasks/todo/update/:id - Update task
 * - DELETE /tasks/todo/list/:id  - Delete task
 */
@Injectable({
    providedIn: 'root'
})
export class TaskApiService extends BaseApiService {
    constructor() {
        super(inject(HttpClient));
    }

    protected get apiUrl(): string {
        return `${environment.apiUrl}/tasks`;
    }

    getMyTasks(): Observable<TaskListResponse> {
        return this.get<TaskListResponse>('/todo/list');
    }

    getTaskById(id: string): Observable<Task> {
        return this.get<Task>(`/todo/list/${id}`);
    }

    createTask(data: CreateTaskDto): Observable<Task> {
        return this.post<Task>('/todo/create', data);
    }

    updateTask(id: string, data: UpdateTaskDto): Observable<Task> {
        return this.patch<Task>(`/todo/update/${id}`, data);
    }

    deleteTask(id: string): Observable<void> {
        return this.delete<void>(`/todo/list/${id}`);
    }

    getAllTasks(): Observable<Task[]> {
        return this.get<Task[]>('');
    }
}
