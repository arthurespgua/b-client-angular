export interface ApiError {
    message     : string;
    statusCode  : number;
    error      ?: string;
    details    ?: any;
}

export interface PaginatedResponse<T> {
    data       : T[];
    total      : number;
    page       : number;
    limit      : number;
    totalPages : number;
}
