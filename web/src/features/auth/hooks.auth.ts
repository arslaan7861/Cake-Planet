import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authApi } from "./api.auth";
import {
  LoginFormValues,
  RegisterFormValues,
  ResendOtpFormValues,
  VerifyOtpFormValues,
} from "./schema.auth";

export const AUTH_KEYS = {
  currentUser: ["currentUser"] as const,
};

export function useCurrentUserQuery() {
  return useQuery({
    queryKey: AUTH_KEYS.currentUser,
    queryFn: authApi.getCurrentUser,
    retry: false, // Don't retry if user is not logged in
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: LoginFormValues) => authApi.login(data),
    onSuccess: (data) => {
      // If it doesn't require OTP, user is fully logged in
      if (!data.requires_otp) {
        queryClient.invalidateQueries({ queryKey: AUTH_KEYS.currentUser });
      }
    },
  });
}

export function useRegister() {
  return useMutation({
    mutationFn: (data: RegisterFormValues) => authApi.register(data),
  });
}

export function useVerifyOtp() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: VerifyOtpFormValues) => authApi.verifyOtp(data),
    onSuccess: () => {
      // OTP verified successfully, user is fully logged in
      queryClient.invalidateQueries({ queryKey: AUTH_KEYS.currentUser });
    },
  });
}

export function useResendOtp() {
  return useMutation({
    mutationFn: (data: ResendOtpFormValues) => authApi.resendOtp(data),
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: (data: { email: string }) => authApi.forgotPassword(data),
  });
}

export function useResetPassword() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: any) => authApi.resetPassword(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: AUTH_KEYS.currentUser });
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: () => {
      // Reset user query on successful logout
      queryClient.setQueryData(AUTH_KEYS.currentUser, null);
      queryClient.invalidateQueries({ queryKey: AUTH_KEYS.currentUser });
    },
  });
}
