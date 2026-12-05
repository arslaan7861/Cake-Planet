import { api } from "@/lib/api";
import { AuthUser, TokenResponse } from "./types.auth";
import {
  LoginFormValues,
  RegisterFormValues,
  ResendOtpFormValues,
  VerifyOtpFormValues,
} from "./schema.auth";

export const authApi = {
  register: (data: RegisterFormValues): Promise<TokenResponse> => {
    return api.post("/v1/auth/register", data);
  },

  login: (data: LoginFormValues): Promise<TokenResponse> => {
    return api.post("/v1/auth/login", data);
  },

  verifyOtp: (data: VerifyOtpFormValues): Promise<TokenResponse> => {
    return api.post("/v1/auth/verify-otp", data);
  },

  resendOtp: (data: ResendOtpFormValues): Promise<TokenResponse> => {
    return api.post("/v1/auth/resend-otp", data);
  },

  forgotPassword: (data: { email: string }): Promise<TokenResponse> => {
    return api.post("/v1/auth/forgot-password", data);
  },

  resetPassword: (data: any): Promise<TokenResponse> => {
    return api.post("/v1/auth/reset-password", data);
  },

  logout: (): Promise<TokenResponse> => {
    return api.post("/v1/auth/logout");
  },

  getCurrentUser: (): Promise<AuthUser> => {
    return api.get("/v1/auth/me");
  },
};
