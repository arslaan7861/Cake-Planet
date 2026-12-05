"use client";

import { LoginForm } from "./LoginForm";
import { SignupForm } from "./SignupForm";
import { OtpVerificationModal } from "./OtpVerificationModal";
import { ForgotPasswordModal } from "./ForgotPasswordModal";
import { ResetPasswordModal } from "./ResetPasswordModal";

export function AuthModalsProvider() {
  return (
    <>
      <LoginForm />
      <SignupForm />
      <OtpVerificationModal />
      <ForgotPasswordModal />
      <ResetPasswordModal />
    </>
  );
}
