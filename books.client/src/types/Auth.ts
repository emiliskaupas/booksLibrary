// src/types/Auth.ts
export interface User {
  id: number;
  username: string;
  email: string;
}

export interface AuthResponse {
  userId: number;
  username: string;
  email: string;
  token: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  username: string;
  password: string;
}

export interface UserProfile {
  id: number;
  username: string;
  email: string;
  createdAt: string;
  lastLoginAt?: string;
}
