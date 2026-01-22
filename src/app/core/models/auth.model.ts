export interface LoginDto {
    email    : string;
    password : string;
}

export interface LoginResponse {
    message : string;
    data    : {
        email : string;
        token : string;
    };
}

export interface RegisterDto {
    name     : string;
    email    : string;
    password : string;
}

export interface RegisterResponse {
    message : string;
    data    : {
        id        : string;
        name      : string;
        email     : string;
        createdAt : Date;
        token     : string;
    };
}

export interface JwtPayload {
    id     : string;
    email  : string;
    name   : string;
    iat   ?: number;
    exp   ?: number;
}

export interface ValidateJwtResponse {
    isValid  : boolean;
    id      ?: string;
    email   ?: string;
    name    ?: string;
    message ?: {
        messageByDefault : string;
        messageInSpanish : string;
    };
}
