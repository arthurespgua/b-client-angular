import { Component, Inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TaskApiService } from '../../services/task-api.service';
import { NotificationService } from '@core/services/notification.service';
import { Task, TaskPriority } from '@core/models';

export interface TaskFormDialogData {
    mode  : 'create' | 'edit';
    task ?: Task;
}

@Component({
    selector : 'app-task-form-dialog',
    imports  : [
        CommonModule,
        ReactiveFormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatSelectModule,
        MatProgressSpinnerModule
    ],
    templateUrl : './task-form-dialog.component.html',
    styleUrl    : './task-form-dialog.component.css'
})
export class TaskFormDialogComponent {
    taskForm   : FormGroup;
    priorities : TaskPriority[] = ['baja', 'media', 'alta'];
    isLoading = signal(false);

    constructor(
        private fb           : FormBuilder,
        private taskApi      : TaskApiService,
        private notification : NotificationService,
        public  dialogRef    : MatDialogRef<TaskFormDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data : TaskFormDialogData
    ) {
        this.taskForm = this.fb.group({
            name: [
                data.task?.name || '',
                [Validators.required, Validators.minLength(3), Validators.maxLength(52)]
            ],
            description: [
                data.task?.description || '',
                [Validators.required, Validators.minLength(10), Validators.maxLength(256)]
            ],
            priority: [
                data.task?.priority || 'media',
                [Validators.required]
            ],
            status: [
                data.task?.status ?? false
            ]
        });
    }

    get isEditMode(): boolean {
        return this.data.mode === 'edit';
    }

    get dialogTitle(): string {
        return this.isEditMode ? 'Editar Tarea' : 'Nueva Tarea';
    }

    onSubmit(): void {
        if (this.taskForm.invalid) {
            this.taskForm.markAllAsTouched();
            return;
        }

        // Deshabilitar el formulario durante el guardado
        this.isLoading.set(true);
        this.taskForm.disable();

        const formValue = { ...this.taskForm.value };

        // Eliminar el campo status si estamos creando (el backend no lo acepta en create)
        if (!this.isEditMode) {
            delete formValue.status;
        }

        const request$ = this.isEditMode
            ? this.taskApi.updateTask(this.data.task!.id, formValue)
            : this.taskApi.createTask(formValue);

        request$.subscribe({
            next: () => {
                this.notification.success(
                    this.isEditMode ? 'Tarea actualizada correctamente' : 'Tarea creada correctamente'
                );
                this.dialogRef.close(true);
            },
            error: (error) => {
                console.error('Error al guardar tarea:', error);
                this.isLoading.set(false);
                this.taskForm.enable();
            }
        });
    }

    onCancel(): void {
        this.dialogRef.close(false);
    }

    getNameErrorMessage(): string {
        const name = this.taskForm.get('name');
        if (name?.hasError('required')) {
            return 'El nombre es requerido';
        }
        if (name?.hasError('minlength')) {
            return 'Mínimo 3 caracteres';
        }
        if (name?.hasError('maxlength')) {
            return 'Máximo 52 caracteres';
        }
        return '';
    }

    getDescriptionErrorMessage(): string {
        const description = this.taskForm.get('description');
        if (description?.hasError('required')) {
            return 'La descripción es requerida';
        }
        if (description?.hasError('minlength')) {
            return 'Mínimo 10 caracteres';
        }
        if (description?.hasError('maxlength')) {
            return 'Máximo 256 caracteres';
        }
        return '';
    }
}
