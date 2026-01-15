import { api } from "./api";
import { jwtDecode } from "jwt-decode";

export interface LoginPayload {
    email: string;
    password: string;
}

export interface RegisterPayload {
    name: string;
    email: string;
    password: string;
}

export interface JwtUser {
    id: string;
    email?: string;
}

export async function login(data: LoginPayload): Promise<JwtUser> {
    const res = await api<{ token: string }>("/auth/login", {
        method: "POST",
        body: JSON.stringify(data),
    });

    localStorage.setItem("token", res.token);
    return jwtDecode<JwtUser>(res.token);
}

export async function register(data: RegisterPayload): Promise<void> {
    await api("/auth/register", {
        method: "POST",
        body: JSON.stringify(data),
    });
}

export function logout() {
    localStorage.removeItem("token");
}

export function getCurrentUser(): JwtUser | null {
    const token = localStorage.getItem("token");
    if (!token) return null;

    try {
        return jwtDecode<JwtUser>(token);
    } catch {
        return null;
    }
}
