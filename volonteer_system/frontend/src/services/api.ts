// src/services/api.ts
export const API_BASE_URL = "/api";

// === Типы ===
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

export interface Report {
  id: number;
  title: string;
  description: string;
  event: EventType;
  created_by: User;
  created_at: string;
  updated_at: string;
  photos?: string[];
  trees_planted?: number;
  participants_count?: number;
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

// === ApiService ===
class ApiService {
  private getAuthHeaders() {
    const token = localStorage.getItem("access_token");
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  async login(loginData: LoginData): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/users/login/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        errorData.detail || this.formatErrors(errorData) || "Ошибка входа"
      );
    }

    const data = await response.json();
    if (data.tokens?.access) {
      localStorage.setItem("access_token", data.tokens.access);
      localStorage.setItem("user", JSON.stringify(data.user));
    }
    return data;
  }

  async register(registerData: RegisterData): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/users/register/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(registerData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      const errorMessage = this.formatErrors(errorData);
      throw new Error(errorMessage);
    }

    const data = await response.json();
    if (data.tokens?.access) {
      localStorage.setItem("access_token", data.tokens.access);
      localStorage.setItem("user", JSON.stringify(data.user));
    }
    return data;
  }

  async getProfile(): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/users/profile/`, {
      method: "GET",
      headers: this.getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error("Ошибка загрузки профиля");
    }

    return response.json();
  }

  async updateProfile(data: ProfileUpdateData): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/users/profile/`, {
      method: "PUT",
      headers: {
        ...this.getAuthHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        errorData.detail ||
          this.formatErrors(errorData) ||
          "Ошибка обновления профиля"
      );
    }

    const userData = await response.json();
    localStorage.setItem("user", JSON.stringify(userData));
    return userData;
  }

  // ✅ Правильный URL для мероприятий: /api/events/events/
  async getEvents(): Promise<EventType[]> {
    const response = await fetch(`${API_BASE_URL}/events/events/`, {
      headers: this.getAuthHeaders(),
    });

    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        this.logout();
        window.location.href = "/";
        throw new Error("Сессия истекла. Пожалуйста, войдите снова.");
      }
      const errorData = await response.json();
      throw new Error(
        errorData.detail || errorData.message || `Ошибка ${response.status}: ${response.statusText}`
      );
    }

    const data = await response.json();
    if (Array.isArray(data)) return data;
    if (data && typeof data === "object" && Array.isArray(data.results)) return data.results;
    throw new Error("Сервер вернул некорректный формат данных");
  }

  // ✅ Правильный URL для поиска: /api/events/events/search/
  async searchEvents(params: EventSearchParams): Promise<EventType[]> {
    const url = new URL(`${API_BASE_URL}/events/events/search/`, window.location.origin);
    Object.keys(params).forEach((key) => {
      const value = params[key as keyof EventSearchParams];
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.append(key, value.toString());
      }
    });

    const response = await fetch(url.toString(), {
      headers: this.getAuthHeaders(),
    });

    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        this.logout();
        window.location.href = "/";
        throw new Error("Сессия истекла");
      }
      const errorData = await response.json();
      throw new Error(errorData.detail || "Ошибка поиска мероприятий");
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
      if (data && typeof data === "object" && Array.isArray(data.results)) {
        return data.results;
      }
      throw new Error("Некорректный ответ от API: не массив");
    }
    return data;
  }

  async applyToEvent(data: ApplicationCreateData): Promise<Application> {
    const response = await fetch(`${API_BASE_URL}/applications/apply/`, {
      method: "POST",
      headers: {
        ...this.getAuthHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        this.logout();
        window.location.href = "/";
        throw new Error("Сессия истекла");
      }
      const errorData = await response.json();
      throw new Error(
        errorData.detail ||
          this.formatErrors(errorData) ||
          "Не удалось подать заявку"
      );
    }

    return response.json();
  }

  async cancelApplication(applicationId: number): Promise<void> {
    const response = await fetch(
      `${API_BASE_URL}/applications/${applicationId}/cancel/`,
      {
        method: "POST",
        headers: this.getAuthHeaders(),
      }
    );

    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        this.logout();
        window.location.href = "/";
        throw new Error("Сессия истекла");
      }
      const errorData = await response.json();
      throw new Error(
        errorData.detail || this.formatErrors(errorData) || "Не удалось отменить заявку"
      );
    }
  }

  async getApplicationsHistory(): Promise<Application[]> {
    const response = await fetch(
      `${API_BASE_URL}/users/applications/history/`,
      {
        headers: this.getAuthHeaders(),
      }
    );

    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        this.logout();
        window.location.href = "/";
        throw new Error("Сессия истекла");
      }
      throw new Error("Ошибка загрузки истории заявок");
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
      if (data && typeof data === "object" && Array.isArray(data.results)) {
        return data.results;
      }
      throw new Error("Некорректный формат истории заявок");
    }
    return data;
  }

  async createEvent(eventData: any): Promise<EventType> {
    const response = await fetch(`${API_BASE_URL}/events/events/`, {
      method: "POST",
      headers: {
        ...this.getAuthHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(eventData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Не удалось создать мероприятие");
    }

    return response.json();
  }

  async updateEvent(eventId: number, eventData: any): Promise<EventType> {
    const response = await fetch(`${API_BASE_URL}/events/events/${eventId}/`, {
      method: "PUT",
      headers: {
        ...this.getAuthHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(eventData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Не удалось обновить мероприятие");
    }

    return response.json();
  }

  async deleteEvent(eventId: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/events/events/${eventId}/`, {
      method: "DELETE",
      headers: this.getAuthHeaders(),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Не удалось удалить мероприятие");
    }
  }

  async getEventApplications(eventId: number): Promise<Application[]> {
    const response = await fetch(`${API_BASE_URL}/events/events/${eventId}/applications/`, {
      headers: this.getAuthHeaders(),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Не удалось загрузить заявки");
    }

    return response.json();
  }

  async setApplicationStatus(applicationId: number, status: string, eventId: number): Promise<Application> {
    const response = await fetch(`${API_BASE_URL}/events/events/${eventId}/set_application_status/`, {
      method: "POST",
      headers: {
        ...this.getAuthHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        application_id: applicationId,
        status: status
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Не удалось обновить статус заявки");
    }

    return response.json();
  }

  async markAttendance(applicationId: number, eventId: number, attendance: boolean): Promise<Application> {
    const response = await fetch(`${API_BASE_URL}/events/events/${eventId}/mark_attendance/`, {
      method: "POST",
      headers: {
        ...this.getAuthHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        application_id: applicationId,
        attendance: attendance
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Не удалось обновить статус присутствия");
    }

    return response.json();
  }

  // ✅ Исправлено: /api/users/users/
  async getUsers(): Promise<User[]> {
    const response = await fetch(`${API_BASE_URL}/users/users/`, {
      headers: this.getAuthHeaders(),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Не удалось загрузить список пользователей");
    }

    return response.json();
  }

  async getUserById(userId: number): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/users/${userId}/`, {
      headers: this.getAuthHeaders(),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Не удалось загрузить информацию о пользователе");
    }

    return response.json();
  }

  async createReport(reportData: any): Promise<Report> {
    const response = await fetch(`${API_BASE_URL}/reports/`, {
      method: "POST",
      headers: {
        ...this.getAuthHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(reportData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Не удалось создать отчет");
    }

    return response.json();
  }

  async getReports(): Promise<Report[]> {
    const response = await fetch(`${API_BASE_URL}/reports/`, {
      headers: this.getAuthHeaders(),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Не удалось загрузить отчеты");
    }

    return response.json();
  }

  async getEventReports(eventId: number): Promise<Report[]> {
    const response = await fetch(`${API_BASE_URL}/reports/?event_id=${eventId}`, {
      headers: this.getAuthHeaders(),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Не удалось загрузить отчеты для мероприятия");
    }

    return response.json();
  }

  logout(): void {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem("access_token");
  }

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : null;
  }

  private formatErrors(errorData: any): string {
    if (typeof errorData === "string") return errorData;
    if (Array.isArray(errorData))
      return errorData.map((err) => err.message || err).join(", ");
    if (typeof errorData === "object")
      return Object.values(errorData).flat().join(", ");
    return "Произошла ошибка";
  }
}

export const apiService = new ApiService();