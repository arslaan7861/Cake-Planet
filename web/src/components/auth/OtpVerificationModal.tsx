"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useVerifyOtp, useResendOtp, useAuthModalStore } from "@/features/auth";
import { toast } from "sonner";
import { ApiError } from "@/types/api";

export function OtpVerificationModal() {
  const router = useRouter();
  const { isOtpModalOpen, closeOtpModal, otpEmail, returnUrl } = useAuthModalStore();
  const [code, setCode] = useState("");

  const { mutate: verifyOtp, isPending: isVerifying } = useVerifyOtp();
  const { mutate: resendOtp, isPending: isResending } = useResendOtp();

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length !== 6) return;

    verifyOtp(
      { email: otpEmail, code },
      {
        onSuccess: () => {
          toast.success("Verification successful!");
          closeOtpModal();
          setCode(""); // reset code on success
          if (returnUrl && typeof window !== "undefined") {
            const current = window.location.pathname + window.location.search;
            if (returnUrl !== current) {
              router.push(returnUrl);
            }
          }
        },
        onError: (err: unknown) => {
          const error = err as ApiError;
          toast.error(error.message || "Invalid OTP code");
        },
      }
    );
  };

  const handleResend = () => {
    resendOtp(
      { email: otpEmail },
      {
        onSuccess: () => {
          toast.success("A new OTP has been sent to your email");
        },
        onError: (err: unknown) => {
          const error = err as ApiError;
          toast.error(error.message || "Failed to resend OTP");
        },
      }
    );
  };

  return (
    <Dialog open={isOtpModalOpen} onOpenChange={(open) => !open && closeOtpModal()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Check your email</DialogTitle>
          <DialogDescription>
            We've sent a 6-digit verification code to <strong>{otpEmail}</strong>.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleVerify} className="space-y-6 pt-4 flex flex-col items-center">
          <InputOTP
            maxLength={6}
            value={code}
            onChange={(val) => setCode(val)}
            disabled={isVerifying}
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>

          <Button type="submit" className="w-full" disabled={isVerifying || code.length !== 6}>
            {isVerifying ? "Verifying..." : "Verify"}
          </Button>
        </form>

        <div className="mt-4 text-center text-sm">
          Didn't receive the code?{" "}
          <button
            type="button"
            onClick={handleResend}
            disabled={isResending}
            className="text-primary hover:underline disabled:opacity-50"
          >
            {isResending ? "Resending..." : "Click to resend"}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
