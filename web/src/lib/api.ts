import axios from "axios";
import { ApiError } from "@/types/api";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api",
  withCredentials: true,
});

// Response Interceptor: Extract data payload or parse ApiError
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    const parsedError = parseApiError(error);
    return Promise.reject(parsedError);
  }
);

export function parseApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const res = error.response;

    if (!res) {
      return {
        success: false,
        message: "Network error",
      };
    }

    return {
      success: false,
      message: res.data?.message ?? "Something went wrong",
      errors: res.data?.errors,
      validation: res.data?.validation,
      status: res.status,
    };
  }

  return {
    success: false,
    message: "Unexpected error",
  };
}
