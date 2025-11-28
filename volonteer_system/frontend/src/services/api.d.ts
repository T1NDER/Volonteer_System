// src/services/api.d.ts
export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  phone?: string;
  date_joined: string;
  skills?: string[];
  availability?: Record<string, string>;
  role?: "volunteer" | "coordinator" | "admin";
}

export interface EventType {
  id: number;
  name: string;
  description: string;
  date: string;
  time: string;
  location: string;
  required_skills: string[];
  max_participants: number;
  coordinator?: User;
  created_at: string;
  updated_at: string;
}

export interface Application {
  id: number;
  user: User;
  event: EventType;
  status: "pending" | "approved" | "rejected";
  applied_at: string;
  attendance: boolean;
}

export interface AuthResponse {
  message: string;
  user: User;
  tokens: {
    refresh: string;
    access: string;
  };
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  password_confirm: string;
  first_name: string;
  last_name: string;
  phone?: string;
}

export interface ProfileUpdateData {
  first_name?: string;
  last_name?: string;
  phone?: string;
  skills?: string[];
  availability?: Record<string, string>;
}

export interface ApplicationCreateData {
  event_id: number;
}

export interface EventSearchParams {
  q?: string;
  date_from?: string;
  date_to?: string;
  skills?: string;
}