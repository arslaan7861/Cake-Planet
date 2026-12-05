export interface ApiClientConfig {
  baseURL: string;
  getToken?: () => Promise<string | null> | string | null;
  onUnauthorized?: () => void;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}
