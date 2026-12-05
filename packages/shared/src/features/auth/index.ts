import { AxiosInstance } from 'axios';
import { CustomerOtpRequestInput, CustomerOtpVerifyInput, StaffLoginInput } from '../../schemas/auth.schema';
import { User } from '../../types/user';

export const createAuthApi = (api: AxiosInstance) => ({
  requestCustomerOtp: (data: CustomerOtpRequestInput) =>
    api.post<{ message: string; expiresInSeconds: number }>('/api/v1/auth/otp/request', data).then(r => r.data),

  verifyCustomerOtp: (data: CustomerOtpVerifyInput) =>
    api.post<{ token: string; user: User }>('/api/v1/auth/otp/verify', data).then(r => r.data),

  loginStaff: (data: StaffLoginInput) =>
    api.post<{ token: string; user: User; portalRedirect: string }>('/api/v1/auth/staff/login', data).then(r => r.data),
});

export * from '../../schemas/auth.schema';
export * from '../../types/user';
