export interface AuthUser {
  id: number;
  email: string;
  full_name: string | null;
  is_verified: boolean;
  google_id: string | null;
}

export interface TokenResponse {
  success: boolean;
  message: string;
  requires_otp: boolean;
}
