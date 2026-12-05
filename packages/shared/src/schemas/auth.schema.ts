import { z } from 'zod';

export const CustomerOtpRequestSchema = z.object({
  phoneNumber: z.string().regex(/^\+?[1-9]\d{9,14}$/, 'Please enter a valid international mobile number'),
});

export const CustomerOtpVerifySchema = z.object({
  phoneNumber: z.string(),
  otpCode: z.string().length(6, 'Verification code must be precisely 6 digits'),
});

export const StaffLoginSchema = z.object({
  email: z.string().email('Please enter a valid corporate email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export type CustomerOtpRequestInput = z.infer<typeof CustomerOtpRequestSchema>;
export type CustomerOtpVerifyInput = z.infer<typeof CustomerOtpVerifySchema>;
export type StaffLoginInput = z.infer<typeof StaffLoginSchema>;
