// src/services/authServices.ts
import api from "../api/api"; // your axios instance
import type { LoginResponse, RegisterResponse } from "../types/auth.types";

// LOGIN
export const loginUser = async (data: { email: string; password: string }): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>("/auth/login", data);
    return response.data;
};

// REGISTER
export const registerUser = async (data: {
    name: string;
    email: string;
    password: string;
    role: string;
}): Promise<RegisterResponse> => {
    const response = await api.post<RegisterResponse>("/auth/register", data);
    return response.data;
};
