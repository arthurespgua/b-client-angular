export type TaskPriority = 'baja' | 'media' | 'alta';

export interface Task {
    id          : string;
    name        : string;
    description : string;
    priority    : TaskPriority;
    status      : boolean;
    userId      : string;
    createdAt   : Date;
    updatedAt   : Date;
}

export interface CreateTaskDto {
    name        : string;
    description : string;
    priority    : TaskPriority;
}

export interface UpdateTaskDto {
    name        ?: string;
    description ?: string;
    priority    ?: TaskPriority;
    status      ?: boolean;
}

export interface TaskListResponse {
    tasks       : Task[];
    total       : number;
    page       ?: number;
    limit      ?: number;
    totalPages ?: number;
}

export interface TaskFilterOptions {
    priority   ?: TaskPriority;
    status     ?: boolean;
    searchText ?: string;
}
