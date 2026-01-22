import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatMenuModule } from '@angular/material/menu';
import { TaskApiService } from '../../services/task-api.service';
import { AuthService } from '@features/auth/services/auth.service';
import { NotificationService } from '@core/services/notification.service';
import { Task, TaskPriority } from '@core/models';
import { TaskFormDialogComponent } from '../../components/task-form-dialog/task-form-dialog.component';

@Component({
    selector: 'app-task-list',
    imports: [
        CommonModule,
        FormsModule,
        MatToolbarModule,
        MatButtonModule,
        MatIconModule,
        MatCardModule,
        MatChipsModule,
        MatProgressSpinnerModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatDialogModule,
        MatMenuModule
    ],
    templateUrl : './task-list.component.html',
    styleUrl    : './task-list.component.css'
})
export class TaskListComponent implements OnInit {
    // STATE (Signals)
    readonly tasks          = signal<Task[]>([]);
    readonly isLoading      = signal<boolean>(false);
    readonly searchText     = signal<string>('');
    readonly statusFilter   = signal<'all' | 'completed' | 'pending'>('all');
    readonly priorityFilter = signal<TaskPriority | 'all'>('all');

    readonly filteredTasks = computed(() => {
        let filtered = this.tasks();

        const search = this.searchText().toLowerCase();
        if (search) {
            filtered = filtered.filter(task =>
                task.name.toLowerCase().includes(search) ||
                task.description.toLowerCase().includes(search)
            );
        }

        const status = this.statusFilter();
        if (status !== 'all') {
            const isCompleted = status === 'completed';
            filtered = filtered.filter(task => task.status === isCompleted);
        }

        const priority = this.priorityFilter();
        if (priority !== 'all') {
            filtered = filtered.filter(task => task.priority === priority);
        }

        return filtered;
    });

    readonly currentUser;

    // CONSTRUCTOR
    constructor(
        private taskApi      : TaskApiService,
        private authService  : AuthService,
        private notification : NotificationService,
        private dialog       : MatDialog
    ) {
        this.currentUser = this.authService.currentUser;
    }

    // LIFECYCLE HOOKS
    ngOnInit(): void {
        this.loadTasks();
    }

    // PUBLIC METHODS
    loadTasks(): void {
        this.isLoading.set(true);

        this.taskApi.getMyTasks().subscribe({
            next: (response) => {
                this.tasks.set(response.tasks || []);
                this.isLoading.set(false);
            },
            error: (error) => {
                console.error('Error al cargar tareas:', error);
                this.isLoading.set(false);
            }
        });
    }

    openCreateDialog(): void {
        const dialogRef = this.dialog.open(TaskFormDialogComponent, {
            width : '500px',
            data  : { mode: 'create' }
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.loadTasks();
            }
        });
    }

    openEditDialog(task: Task): void {
        const dialogRef = this.dialog.open(TaskFormDialogComponent, {
            width : '500px',
            data  : { mode: 'edit', task }
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.loadTasks();
            }
        });
    }

    toggleTaskStatus(task: Task): void {
        const newStatus = !task.status;
        
        this.taskApi.updateTask(task.id, { status: newStatus }).subscribe({
            next: () => {
                // Update only if the field exists in the task list
                const index = this.tasks().findIndex(t => t.id === task.id);
                if (index !== -1) {
                    const newTasks = [...this.tasks()];
                    newTasks[index] = { ...newTasks[index], status: newStatus };
                    this.tasks.set(newTasks);
                }
                this.notification.success(
                    newStatus ? 'Tarea completada' : 'Tarea marcada como pendiente'
                );
            },
            error: (error) => {
                console.error('Error al actualizar tarea:', error);
            }
        });
    }

    deleteTask(task: Task): void {
        if (confirm(`¿Estás seguro de eliminar la tarea "${task.name}"?`)) {
            this.taskApi.deleteTask(task.id).subscribe({
                next: () => {
                    this.tasks.set(this.tasks().filter(t => t.id !== task.id));
                    this.notification.success('Tarea eliminada correctamente');
                },
                error: (error) => {
                    console.error('Error al eliminar tarea:', error);
                }
            });
        }
    }

    logout(): void {
        this.authService.logout();
    }

    clearFilters(): void {
        this.searchText.set('');
        this.statusFilter.set('all');
        this.priorityFilter.set('all');
    }

    // UTILITY METHODS
    getPriorityColor(priority: TaskPriority): string {
        const colors: Record<TaskPriority, string> = {
            'baja'  : 'primary',
            'media' : 'accent',
            'alta'  : 'warn'
        };
        return colors[priority];
    }

    getPriorityIcon(priority: TaskPriority): string {
        const icons: Record<TaskPriority, string> = {
            'baja'  : 'arrow_downward',
            'media' : 'remove',
            'alta'  : 'arrow_upward'
        };
        return icons[priority];
    }

    trackByTaskId(index: number, task: Task): string {
        return task.id;
    }
}
