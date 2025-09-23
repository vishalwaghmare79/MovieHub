export interface User {
    _id: string;
    name: string;
    email: string;
    role: number;
}

export interface LoginResponse {
    success: boolean;
    message: string; 
    token: string;
    user: User;
}

export interface RegisterResponse {
    success: boolean;
    message: string; 
    user: User;
}

