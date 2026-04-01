import { getAccessToken } from "./supabase";
import type { ApiError } from "@/types";

const API_BASE_URL = process.env.BASE_URL || "http://localhost:3000/api";

type RequestConfig = {
  params?: Record<string, string>;
};
class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async getHeaders(): Promise<HeadersInit> {
    const token = await getAccessToken();
    const headers: HeadersInit = {
      "Content-Type": "application/json",
    };
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
    return headers;
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const error: ApiError = await response.json().catch(() => ({
        statusCode: response.status,
        message: response.statusText,
      }));
      throw error;
    }
    if (response.status === 204) return undefined as T;
    return response.json();
  }

  async get<T>(path: string, config?: RequestConfig): Promise<T> {
    const url = new URL(`${this.baseUrl}${path}`);
    if (config?.params) {
      Object.entries(config?.params).forEach(([k, v]) =>
        url.searchParams.set(k, v),
      );
    }
    const res = await fetch(url.toString(), {
      headers: await this.getHeaders(),
    });
    return this.handleResponse<T>(res);
  }

  async post<T>(path: string, body?: unknown): Promise<T> {
    const res = await fetch(`${this.baseUrl}${path}`, {
      method: "POST",
      headers: await this.getHeaders(),
      body: body ? JSON.stringify(body) : undefined,
    });
    return this.handleResponse<T>(res);
  }

  async postForm<T>(path: string, body: FormData): Promise<T> {
    const token = await getAccessToken();
    const headers: HeadersInit = {};
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const res = await fetch(`${this.baseUrl}${path}`, {
      method: "POST",
      headers,
      body,
    });
    return this.handleResponse<T>(res);
  }

  async patch<T>(path: string, body: unknown): Promise<T> {
    const res = await fetch(`${this.baseUrl}${path}`, {
      method: "PATCH",
      headers: await this.getHeaders(),
      body: JSON.stringify(body),
    });
    return this.handleResponse<T>(res);
  }

  async delete<T>(path: string): Promise<T> {
    const res = await fetch(`${this.baseUrl}${path}`, {
      method: "DELETE",
      headers: await this.getHeaders(),
    });
    return this.handleResponse<T>(res);
  }
}

export const apiClient = new ApiClient(API_BASE_URL);
