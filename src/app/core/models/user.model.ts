export interface User {
    id           : string;
    name         : string;
    email        : string;
    isValidated  : boolean;
    createdAt    : Date;
    updatedAt   ?: Date;
}

export interface CreateUserDto {
    name     : string;
    email    : string;
    password : string;
}

export interface UpdateUserDto {
    name     ?: string;
    email    ?: string;
    password ?: string;
}

export interface UserResponse {
    id          : string;
    name        : string;
    email       : string;
    isValidated : boolean;
    createdAt   : Date;
}
