import { z } from "zod";

export const registerSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  full_name: z.string().optional(),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

export const verifyOtpSchema = z.object({
  email: z.string().email(),
  code: z.string().length(6, "OTP must be exactly 6 digits."),
});

export const resendOtpSchema = z.object({
  email: z.string().email(),
});

export type RegisterFormValues = z.infer<typeof registerSchema>;
export type LoginFormValues = z.infer<typeof loginSchema>;
export type VerifyOtpFormValues = z.infer<typeof verifyOtpSchema>;
export type ResendOtpFormValues = z.infer<typeof resendOtpSchema>;

export const forgotPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

export const resetPasswordSchema = z.object({
  email: z.string().email(),
  code: z.string().length(6, "OTP must be exactly 6 digits."),
  new_password: z.string().min(8, "Password must be at least 8 characters."),
});

export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;
