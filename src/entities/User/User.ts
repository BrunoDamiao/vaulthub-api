import { Role } from "@/security/rbac/role-enum";

export interface User {
    id: string;
    name: string;
    email: string;
    password: string;
    role: Role;
    active: boolean;
    created_at: Date;
    updated_at: Date;
}

export interface UserCreateDTO{
    name: string;
    email: string;
    password: string;
    role?: Role;
}

export interface UserCreateResponse {
    id: string;
    name: string;
    email: string;
    role: Role;
    active: boolean;
    updatedAt?: Date;
}

export interface UserUpdateDTO{
    name: string;
    email: string;
    role?: Role;
}

export interface LoginDTO{
    email: string;
    password: string;
}

export interface LoginResponse{
    token: string;
    user: {
        id: string;
        name: string;
        email: string;
        role: Role;
    }
}

export interface SignupDTO{
    name: string;
    email: string;
    password: string;
}

export interface SignupResponse {
    id: string,
    name: string,
    email: string,
    role: Role,
    active: boolean,
    created_at: Date,
    updated_at: Date
}